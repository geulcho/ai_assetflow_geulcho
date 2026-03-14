import type { User, Asset, AssetHistory, Ticket } from '../types';

// Current logged-in user (Admin)
export const currentUser: User = {
  id: 'user-1',
  companyId: 'company-1',
  email: 'admin@assetflow.com',
  name: '김철수',
  role: 'ADMIN',
  department: 'IT',
  avatar: undefined,
};

// Mock Users
export const mockUsers: User[] = [
  currentUser,
  {
    id: 'user-2',
    companyId: 'company-1',
    email: 'manager@assetflow.com',
    name: '이영희',
    role: 'MANAGER',
    department: 'HR',
  },
  {
    id: 'user-3',
    companyId: 'company-1',
    email: 'member1@assetflow.com',
    name: '박민수',
    role: 'MEMBER',
    department: 'Engineering',
  },
  {
    id: 'user-4',
    companyId: 'company-1',
    email: 'member2@assetflow.com',
    name: '최지은',
    role: 'MEMBER',
    department: 'Marketing',
  },
  {
    id: 'user-5',
    companyId: 'company-1',
    email: 'member3@assetflow.com',
    name: '정상훈',
    role: 'MEMBER',
    department: 'Sales',
  },
];

// Mock Assets
export const mockAssets: Asset[] = [
  {
    id: 'asset-1',
    companyId: 'company-1',
    categoryId: 'cat-1',
    name: 'MacBook Pro 16" M3',
    type: 'TANGIBLE',
    category: 'PC_LAPTOP',
    status: 'ASSIGNED',
    purchaseDate: new Date('2024-01-15'),
    purchasePrice: 3500000,
    usefulLife: 5,
    serialNumber: 'MBP-2024-001',
    description: 'M3 Max 칩셋, 36GB RAM, 1TB SSD',
    assignedUserId: 'user-3',
    assignedUserName: '박민수',
    location: '본사 3층',
  },
  {
    id: 'asset-2',
    companyId: 'company-1',
    categoryId: 'cat-1',
    name: 'Dell XPS 15',
    type: 'TANGIBLE',
    category: 'PC_LAPTOP',
    status: 'AVAILABLE',
    purchaseDate: new Date('2024-02-20'),
    purchasePrice: 2200000,
    usefulLife: 5,
    serialNumber: 'DELL-2024-005',
    description: 'i7-13700H, 32GB RAM, 512GB SSD',
    location: '본사 창고',
  },
  {
    id: 'asset-3',
    companyId: 'company-1',
    categoryId: 'cat-2',
    name: 'LG UltraWide 34"',
    type: 'TANGIBLE',
    category: 'MONITOR',
    status: 'ASSIGNED',
    purchaseDate: new Date('2023-11-10'),
    purchasePrice: 850000,
    usefulLife: 7,
    serialNumber: 'MON-2023-042',
    assignedUserId: 'user-4',
    assignedUserName: '최지은',
    location: '본사 4층',
  },
  {
    id: 'asset-4',
    companyId: 'company-1',
    categoryId: 'cat-3',
    name: 'GitHub Enterprise',
    type: 'INTANGIBLE',
    category: 'SAAS_SUBSCRIPTION',
    status: 'ASSIGNED',
    purchaseDate: new Date('2023-06-01'),
    purchasePrice: 12000000,
    expirationDate: new Date('2026-06-01'),
    description: '연간 구독 - 50명 라이선스',
    assignedUserId: 'user-1',
    assignedUserName: '김철수',
  },
  {
    id: 'asset-5',
    companyId: 'company-1',
    categoryId: 'cat-3',
    name: 'assetflow.io',
    type: 'INTANGIBLE',
    category: 'DOMAIN',
    status: 'ASSIGNED',
    purchaseDate: new Date('2023-03-15'),
    purchasePrice: 50000,
    expirationDate: new Date('2026-03-15'),
    description: '회사 메인 도메인',
    assignedUserId: 'user-1',
    assignedUserName: '김철수',
  },
  {
    id: 'asset-6',
    companyId: 'company-1',
    categoryId: 'cat-4',
    name: 'Herman Miller Aeron Chair',
    type: 'TANGIBLE',
    category: 'FURNITURE',
    status: 'IN_REPAIR',
    purchaseDate: new Date('2022-08-20'),
    purchasePrice: 1500000,
    usefulLife: 10,
    serialNumber: 'CHAIR-2022-018',
    description: '사이즈 B, 블랙',
    location: '수리센터',
  },
  {
    id: 'asset-7',
    companyId: 'company-1',
    categoryId: 'cat-1',
    name: 'iPad Pro 12.9"',
    type: 'TANGIBLE',
    category: 'OFFICE_SUPPLIES',
    status: 'ASSIGNED',
    purchaseDate: new Date('2024-03-01'),
    purchasePrice: 1400000,
    usefulLife: 4,
    serialNumber: 'IPAD-2024-003',
    assignedUserId: 'user-2',
    assignedUserName: '이영희',
    location: '본사 2층',
  },
  {
    id: 'asset-8',
    companyId: 'company-1',
    categoryId: 'cat-3',
    name: 'Figma Professional',
    type: 'INTANGIBLE',
    category: 'SAAS_SUBSCRIPTION',
    status: 'ASSIGNED',
    purchaseDate: new Date('2023-09-01'),
    purchasePrice: 7200000,
    expirationDate: new Date('2026-09-01'),
    description: '연간 구독 - 30명 디자인 시트',
    assignedUserId: 'user-1',
    assignedUserName: '김철수',
  },
];

// Mock Asset History
export const mockAssetHistory: AssetHistory[] = [
  {
    id: 'history-1',
    assetId: 'asset-1',
    assetName: 'MacBook Pro 16" M3',
    assignedUserId: 'user-3',
    assignedUserName: '박민수',
    actionType: 'ASSIGN',
    actionDate: new Date('2024-01-20'),
    notes: '신규 입사자에게 지급',
    performedBy: '김철수',
  },
  {
    id: 'history-2',
    assetId: 'asset-3',
    assetName: 'LG UltraWide 34"',
    assignedUserId: 'user-5',
    assignedUserName: '정상훈',
    actionType: 'ASSIGN',
    actionDate: new Date('2023-11-15'),
    notes: '초기 할당',
    performedBy: '김철수',
  },
  {
    id: 'history-3',
    assetId: 'asset-3',
    assetName: 'LG UltraWide 34"',
    assignedUserId: 'user-5',
    assignedUserName: '정상훈',
    actionType: 'RETURN',
    actionDate: new Date('2024-02-10'),
    notes: '부서 이동으로 인한 반납',
    performedBy: '이영희',
  },
  {
    id: 'history-4',
    assetId: 'asset-3',
    assetName: 'LG UltraWide 34"',
    assignedUserId: 'user-4',
    assignedUserName: '최지은',
    actionType: 'ASSIGN',
    actionDate: new Date('2024-02-12'),
    notes: '재할당',
    performedBy: '이영희',
  },
  {
    id: 'history-5',
    assetId: 'asset-6',
    assetName: 'Herman Miller Aeron Chair',
    actionType: 'REPAIR',
    actionDate: new Date('2024-03-05'),
    notes: '가스실린더 교체 필요',
    performedBy: '김철수',
  },
];

// Mock Tickets
export const mockTickets: Ticket[] = [
  {
    id: 'ticket-1',
    companyId: 'company-1',
    requesterId: 'user-3',
    requesterName: '박민수',
    assetId: 'asset-1',
    assetName: 'MacBook Pro 16" M3',
    title: '노트북 키보드 일부 키 작동 불량',
    description: 'Space bar와 Enter 키가 간헐적으로 작동하지 않습니다. 수리가 필요합니다.',
    status: 'IN_PROGRESS',
    priority: 'HIGH',
    createdAt: new Date('2024-03-10'),
    updatedAt: new Date('2024-03-11'),
  },
  {
    id: 'ticket-2',
    companyId: 'company-1',
    requesterId: 'user-4',
    requesterName: '최지은',
    title: '추가 모니터 지급 요청',
    description: '듀얼 모니터 환경이 필요하여 추가 모니터 1대를 요청드립니다.',
    status: 'OPEN',
    priority: 'MEDIUM',
    createdAt: new Date('2024-03-12'),
  },
  {
    id: 'ticket-3',
    companyId: 'company-1',
    requesterId: 'user-5',
    requesterName: '정상훈',
    title: 'Notion 라이선스 요청',
    description: '팀 프로젝트 관리를 위해 Notion 유료 라이선스가 필요합니다.',
    status: 'IN_REVIEW',
    priority: 'LOW',
    createdAt: new Date('2024-03-08'),
    updatedAt: new Date('2024-03-09'),
  },
  {
    id: 'ticket-4',
    companyId: 'company-1',
    requesterId: 'user-2',
    requesterName: '이영희',
    assetId: 'asset-7',
    assetName: 'iPad Pro 12.9"',
    title: 'iPad 액세서리 지급 요청',
    description: 'Apple Pencil 및 Magic Keyboard 지급을 요청드립니다.',
    status: 'COMPLETED',
    priority: 'MEDIUM',
    createdAt: new Date('2024-02-28'),
    updatedAt: new Date('2024-03-05'),
  },
];

// Helper functions (accept data as parameter for use with Supabase or mock)
export const getAssetsByStatus = (assets: Asset[] = mockAssets) => {
  const statusCounts = {
    AVAILABLE: 0,
    ASSIGNED: 0,
    IN_REPAIR: 0,
    DISPOSED: 0,
    REGISTERED: 0,
  };
  assets.forEach((asset) => {
    statusCounts[asset.status]++;
  });
  return statusCounts;
};

export const getAssetsByCategory = (assets: Asset[] = mockAssets) => {
  const categoryCounts: Record<string, number> = {};
  assets.forEach((asset) => {
    categoryCounts[asset.category] = (categoryCounts[asset.category] || 0) + 1;
  });
  return categoryCounts;
};

export const getExpiringAssets = (assets: Asset[], daysThreshold: number = 30) => {
  const now = new Date();
  const threshold = new Date(now.getTime() + daysThreshold * 24 * 60 * 60 * 1000);
  return assets.filter((asset) => {
    if (!asset.expirationDate) return false;
    return asset.expirationDate <= threshold && asset.expirationDate >= now;
  });
};

export const getTicketsByStatus = (tickets: Ticket[] = mockTickets) => {
  const statusCounts = {
    OPEN: 0,
    IN_REVIEW: 0,
    IN_PROGRESS: 0,
    COMPLETED: 0,
    REJECTED: 0,
  };
  tickets.forEach((ticket) => {
    statusCounts[ticket.status]++;
  });
  return statusCounts;
};

// Calculate depreciation
export const calculateDepreciation = (
  purchasePrice: number,
  purchaseDate: Date,
  usefulLife: number
): { currentValue: number; depreciationRate: number } => {
  const now = new Date();
  const yearsElapsed = (now.getTime() - purchaseDate.getTime()) / (365.25 * 24 * 60 * 60 * 1000);
  const depreciationRate = Math.min(yearsElapsed / usefulLife, 1);
  const currentValue = Math.max(purchasePrice * (1 - depreciationRate), 0);

  return { currentValue, depreciationRate };
};
