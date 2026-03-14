import { supabase, isSupabaseConfigured } from './supabase';
import type { User, Asset, AssetHistory, Ticket } from '../app/types';

// Helper to parse date from Supabase response
function parseDate(val: string | null): Date | undefined {
  if (!val) return undefined;
  const d = new Date(val);
  return isNaN(d.getTime()) ? undefined : d;
}

// Map DB row to Asset
function mapAsset(row: Record<string, unknown>): Asset {
  return {
    id: row.id as string,
    companyId: row.company_id as string,
    categoryId: row.category_id as string,
    name: row.name as string,
    type: row.type as Asset['type'],
    category: row.category as Asset['category'],
    status: row.status as Asset['status'],
    purchaseDate: parseDate(row.purchase_date as string),
    purchasePrice: (row.purchase_price as number) ?? undefined,
    expirationDate: parseDate(row.expiration_date as string),
    usefulLife: (row.useful_life as number) ?? undefined,
    serialNumber: (row.serial_number as string) ?? undefined,
    description: (row.description as string) ?? undefined,
    assignedUserId: (row.assigned_user_id as string) ?? undefined,
    assignedUserName: (row.assigned_user_name as string) ?? undefined,
    location: (row.location as string) ?? undefined,
  };
}

// Map DB row to User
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

// Map DB row to AssetHistory
function mapAssetHistory(row: Record<string, unknown>): AssetHistory {
  return {
    id: row.id as string,
    assetId: row.asset_id as string,
    assetName: row.asset_name as string,
    assignedUserId: (row.assigned_user_id as string) ?? undefined,
    assignedUserName: (row.assigned_user_name as string) ?? undefined,
    actionType: row.action_type as AssetHistory['actionType'],
    actionDate: parseDate(row.action_date as string) ?? new Date(),
    notes: (row.notes as string) ?? undefined,
    performedBy: row.performed_by as string,
  };
}

// Map DB row to Ticket
function mapTicket(row: Record<string, unknown>): Ticket {
  return {
    id: row.id as string,
    companyId: row.company_id as string,
    requesterId: row.requester_id as string,
    requesterName: row.requester_name as string,
    assetId: (row.asset_id as string) ?? undefined,
    assetName: (row.asset_name as string) ?? undefined,
    title: row.title as string,
    description: row.description as string,
    status: row.status as Ticket['status'],
    priority: (row.priority as Ticket['priority']) ?? undefined,
    createdAt: parseDate(row.created_at as string) ?? new Date(),
    updatedAt: parseDate(row.updated_at as string),
  };
}

// Fetch functions - all filtered by companyId (같은 회사 데이터만)
export async function fetchUsers(companyId: string): Promise<User[]> {
  if (!isSupabaseConfigured()) throw new Error('Supabase not configured');
  const { data, error } = await supabase!.from('users').select('*').eq('company_id', companyId);
  if (error) throw error;
  return (data ?? []).map(mapUser);
}

export async function fetchAssets(companyId: string): Promise<Asset[]> {
  if (!isSupabaseConfigured()) throw new Error('Supabase not configured');
  const { data, error } = await supabase!.from('assets').select('*').eq('company_id', companyId);
  if (error) throw error;
  return (data ?? []).map(mapAsset);
}

export async function fetchAsset(id: string, companyId: string): Promise<Asset | null> {
  if (!isSupabaseConfigured()) throw new Error('Supabase not configured');
  const { data, error } = await supabase!
    .from('assets')
    .select('*')
    .eq('id', id)
    .eq('company_id', companyId)
    .single();
  if (error) {
    if (error.code === 'PGRST116') return null;
    throw error;
  }
  return data ? mapAsset(data) : null;
}

export async function fetchAssetHistory(assetId: string): Promise<AssetHistory[]> {
  if (!isSupabaseConfigured()) throw new Error('Supabase not configured');
  const { data, error } = await supabase!.from('asset_history').select('*').eq('asset_id', assetId).order('action_date', { ascending: false });
  if (error) throw error;
  return (data ?? []).map(mapAssetHistory);
}

export async function fetchTickets(companyId: string): Promise<Ticket[]> {
  if (!isSupabaseConfigured()) throw new Error('Supabase not configured');
  const { data, error } = await supabase!.from('tickets').select('*').eq('company_id', companyId);
  if (error) throw error;
  return (data ?? []).map(mapTicket);
}

export async function fetchTicket(id: string, companyId: string): Promise<Ticket | null> {
  if (!isSupabaseConfigured()) throw new Error('Supabase not configured');
  const { data, error } = await supabase!
    .from('tickets')
    .select('*')
    .eq('id', id)
    .eq('company_id', companyId)
    .single();
  if (error) {
    if (error.code === 'PGRST116') return null;
    throw error;
  }
  return data ? mapTicket(data) : null;
}
