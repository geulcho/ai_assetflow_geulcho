import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import type { User } from '../app/types';
import { currentUser as mockCurrentUser } from '../app/lib/mock-data';

type AuthState = {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
};

type AuthContextValue = AuthState & {
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signUp: (params: {
    email: string;
    password: string;
    name: string;
    companyName: string;
    joinCode?: string;
  }) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function mapUser(row: Record<string, unknown>): User {
  return {
    id: row.id as string,
    companyId: row.company_id as string,
    email: row.email as string,
    name: row.name as string,
    role: row.role as User['role'],
    department: (row.department as string) ?? undefined,
    avatar: (row.avatar as string) ?? undefined,
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUserByAuthId = useCallback(async (authId: string): Promise<User | null> => {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('auth_id', authId)
      .single();
    if (error || !data) return null;
    return mapUser(data);
  }, []);

  const initAuth = useCallback(async () => {
    if (!isSupabaseConfigured()) {
      setUser(mockCurrentUser);
      setLoading(false);
      return;
    }

    try {
      const { data: { session } } = await supabase!.auth.getSession();
      if (session?.user) {
        const profile = await fetchUserByAuthId(session.user.id);
        setUser(profile);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, [fetchUserByAuthId]);

  useEffect(() => {
    initAuth();

    if (!isSupabaseConfigured()) return;

    const { data: { subscription } } = supabase!.auth.onAuthStateChange(
      async (event, session) => {
        if (session?.user) {
          const profile = await fetchUserByAuthId(session.user.id);
          setUser(profile);
        } else {
          setUser(null);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, [initAuth, fetchUserByAuthId]);

  const signIn = useCallback(
    async (email: string, password: string): Promise<{ error: string | null }> => {
      if (!supabase) return { error: 'Supabase가 설정되지 않았습니다' };
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return { error: error.message };
      if (!data.user) return { error: '로그인에 실패했습니다' };
      const profile = await fetchUserByAuthId(data.user.id);
      if (!profile) return { error: '프로필을 찾을 수 없습니다. 관리자에게 문의하세요.' };
      setUser(profile);
      return { error: null };
    },
    [fetchUserByAuthId]
  );

  const signUp = useCallback(
    async (params: {
      email: string;
      password: string;
      name: string;
      companyName: string;
      joinCode?: string;
    }): Promise<{ error: string | null }> => {
      if (!supabase) return { error: 'Supabase가 설정되지 않았습니다' };

      let companyId: string;

      if (params.joinCode?.trim()) {
        const { data: company } = await supabase
          .from('companies')
          .select('id')
          .eq('join_code', params.joinCode.trim())
          .single();
        if (!company) return { error: '유효하지 않은 가입 코드입니다' };
        companyId = company.id;
      } else {
        const joinCode = `AF${Date.now().toString(36).toUpperCase()}`;
        const { data: newCompany, error: companyError } = await supabase
          .from('companies')
          .insert({ name: params.companyName, join_code: joinCode })
          .select('id')
          .single();
        if (companyError) return { error: companyError.message };
        companyId = newCompany.id;
      }

      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: params.email,
        password: params.password,
        options: { data: { name: params.name } },
      });
      if (authError) return { error: authError.message };
      if (!authData.user) return { error: '회원가입에 실패했습니다' };

      const { error: userError } = await supabase.from('users').insert({
        auth_id: authData.user.id,
        company_id: companyId,
        email: params.email,
        name: params.name,
        role: 'ADMIN',
      });
      if (userError) return { error: userError.message };

      const profile = await fetchUserByAuthId(authData.user.id);
      setUser(profile);
      return { error: null };
    },
    [fetchUserByAuthId]
  );

  const signOut = useCallback(async () => {
    if (supabase) await supabase.auth.signOut();
    setUser(null);
  }, []);

  const value: AuthContextValue = {
    user,
    loading,
    isAuthenticated: !!user,
    signIn,
    signUp,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
