import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/auth-context';
import { isSupabaseConfigured } from '../lib/supabase';
import {
  fetchUsers,
  fetchAssets,
  fetchAsset,
  fetchAssetHistory,
  fetchTickets,
  fetchTicket,
} from '../lib/db';
import { mockUsers, mockAssets, mockAssetHistory, mockTickets } from '../app/lib/mock-data';
import type { User, Asset, AssetHistory, Ticket } from '../app/types';

const MOCK_COMPANY_ID = 'company-1';

function filterByCompany<T extends { companyId: string }>(items: T[], companyId: string): T[] {
  return items.filter((item) => item.companyId === companyId);
}

// Use Supabase when configured, otherwise fall back to mock data. All data filtered by company.
function useData<T extends { companyId: string }>(
  fetcher: (companyId: string) => Promise<T[]>,
  mockData: T[]
): { data: T[]; loading: boolean; error: string | null; refetch: () => void } {
  const { user } = useAuth();
  const companyId = user?.companyId ?? MOCK_COMPANY_ID;
  const filteredMock = filterByCompany(mockData, companyId);

  const [data, setData] = useState<T[]>(filteredMock);
  const [loading, setLoading] = useState(isSupabaseConfigured());
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!isSupabaseConfigured()) {
      setData(filterByCompany(mockData, companyId));
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const result = await fetcher(companyId);
      setData(result);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load data');
      setData(filterByCompany(mockData, companyId));
    } finally {
      setLoading(false);
    }
  }, [fetcher, companyId, mockData]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, loading, error, refetch: load };
}

export function useUsers() {
  return useData(fetchUsers, mockUsers);
}

export function useAssets() {
  return useData(fetchAssets, mockAssets);
}

export function useAsset(id: string | undefined) {
  const { user } = useAuth();
  const companyId = user?.companyId ?? MOCK_COMPANY_ID;
  const mockAsset = id ? mockAssets.find((a) => a.id === id && a.companyId === companyId) ?? null : null;

  const [asset, setAsset] = useState<Asset | null>(mockAsset);
  const [loading, setLoading] = useState(!!id && isSupabaseConfigured());

  useEffect(() => {
    if (!id) {
      setAsset(null);
      setLoading(false);
      return;
    }
    if (!isSupabaseConfigured()) {
      setAsset(mockAssets.find((a) => a.id === id && a.companyId === companyId) ?? null);
      setLoading(false);
      return;
    }
    setLoading(true);
    fetchAsset(id, companyId)
      .then(setAsset)
      .catch(() => setAsset(mockAsset))
      .finally(() => setLoading(false));
  }, [id, companyId, mockAsset]);

  return { asset, loading };
}

export function useAssetHistory(assetId: string | undefined) {
  const mockHist = assetId ? mockAssetHistory.filter((h) => h.assetId === assetId) : [];
  const [history, setHistory] = useState<AssetHistory[]>(mockHist);
  const [loading, setLoading] = useState(!!assetId && isSupabaseConfigured());

  useEffect(() => {
    if (!assetId) {
      setHistory([]);
      setLoading(false);
      return;
    }
    if (!isSupabaseConfigured()) {
      setHistory(mockAssetHistory.filter((h) => h.assetId === assetId));
      setLoading(false);
      return;
    }
    setLoading(true);
    fetchAssetHistory(assetId)
      .then(setHistory)
      .catch(() => setHistory(mockAssetHistory.filter((h) => h.assetId === assetId)))
      .finally(() => setLoading(false));
  }, [assetId]);

  return { history, loading };
}

export function useTickets() {
  return useData(fetchTickets, mockTickets);
}

export function useTicket(id: string | undefined) {
  const { user } = useAuth();
  const companyId = user?.companyId ?? MOCK_COMPANY_ID;
  const mockTicket = id ? mockTickets.find((t) => t.id === id && t.companyId === companyId) ?? null : null;

  const [ticket, setTicket] = useState<Ticket | null>(mockTicket);
  const [loading, setLoading] = useState(!!id && isSupabaseConfigured());

  useEffect(() => {
    if (!id) {
      setTicket(null);
      setLoading(false);
      return;
    }
    if (!isSupabaseConfigured()) {
      setTicket(mockTickets.find((t) => t.id === id && t.companyId === companyId) ?? null);
      setLoading(false);
      return;
    }
    setLoading(true);
    fetchTicket(id, companyId)
      .then(setTicket)
      .catch(() => setTicket(mockTicket))
      .finally(() => setLoading(false));
  }, [id, companyId, mockTicket]);

  return { ticket, loading };
}

