import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '../contexts/auth-context';
import { isSupabaseConfigured } from '../lib/supabase';

export function ProtectedRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500">로딩 중...</p>
      </div>
    );
  }

  // Supabase 설정 시: 미인증 사용자는 로그인 페이지로
  if (isSupabaseConfigured() && !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}
