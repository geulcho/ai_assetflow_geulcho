import { z } from 'zod';

// Enums
export const UserRole = {
  ADMIN: 'ADMIN',
  MANAGER: 'MANAGER',
  MEMBER: 'MEMBER',
} as const;

export const AssetType = {
  TANGIBLE: 'TANGIBLE',
  INTANGIBLE: 'INTANGIBLE',
} as const;

export const AssetStatus = {
  REGISTERED: 'REGISTERED',
  AVAILABLE: 'AVAILABLE',
  ASSIGNED: 'ASSIGNED',
  IN_REPAIR: 'IN_REPAIR',
  DISPOSED: 'DISPOSED',
} as const;

export const AssetCategory = {
  OFFICE_SUPPLIES: 'OFFICE_SUPPLIES',
  PC_LAPTOP: 'PC_LAPTOP',
  MONITOR: 'MONITOR',
  FURNITURE: 'FURNITURE',
  DOMAIN: 'DOMAIN',
  SOFTWARE_LICENSE: 'SOFTWARE_LICENSE',
  SAAS_SUBSCRIPTION: 'SAAS_SUBSCRIPTION',
} as const;

export const TicketStatus = {
  OPEN: 'OPEN',
  IN_REVIEW: 'IN_REVIEW',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
  REJECTED: 'REJECTED',
} as const;

export const ActionType = {
  ASSIGN: 'ASSIGN',
  RETURN: 'RETURN',
  REPAIR: 'REPAIR',
  DISPOSE: 'DISPOSE',
} as const;

// Zod Schemas
export const CompanySchema = z.object({
  id: z.string(),
  name: z.string().min(2, '회사명은 최소 2자 이상이어야 합니다'),
  domain: z.string().optional(),
  createdAt: z.date(),
});

export const UserSchema = z.object({
  id: z.string(),
  companyId: z.string(),
  email: z.string().email('올바른 이메일 주소를 입력하세요'),
  name: z.string().min(2, '이름은 최소 2자 이상이어야 합니다'),
  role: z.enum(['ADMIN', 'MANAGER', 'MEMBER']),
  department: z.string().optional(),
  avatar: z.string().optional(),
});

export const AssetSchema = z.object({
  id: z.string(),
  companyId: z.string(),
  categoryId: z.string(),
  name: z.string().min(2, '자산명은 최소 2자 이상이어야 합니다'),
  type: z.enum(['TANGIBLE', 'INTANGIBLE']),
  category: z.enum([
    'OFFICE_SUPPLIES',
    'PC_LAPTOP',
    'MONITOR',
    'FURNITURE',
    'DOMAIN',
    'SOFTWARE_LICENSE',
    'SAAS_SUBSCRIPTION',
  ]),
  status: z.enum(['REGISTERED', 'AVAILABLE', 'ASSIGNED', 'IN_REPAIR', 'DISPOSED']),
  purchaseDate: z.date().optional(),
  purchasePrice: z.number().optional(),
  expirationDate: z.date().optional(),
  usefulLife: z.number().optional(),
  qrCodeUrl: z.string().optional(),
  serialNumber: z.string().optional(),
  description: z.string().optional(),
  assignedUserId: z.string().optional(),
  assignedUserName: z.string().optional(),
  location: z.string().optional(),
});

export const AssetHistorySchema = z.object({
  id: z.string(),
  assetId: z.string(),
  assetName: z.string(),
  assignedUserId: z.string().optional(),
  assignedUserName: z.string().optional(),
  actionType: z.enum(['ASSIGN', 'RETURN', 'REPAIR', 'DISPOSE']),
  actionDate: z.date(),
  notes: z.string().optional(),
  performedBy: z.string(),
});

export const TicketSchema = z.object({
  id: z.string(),
  companyId: z.string(),
  requesterId: z.string(),
  requesterName: z.string(),
  assetId: z.string().optional(),
  assetName: z.string().optional(),
  title: z.string().min(3, '제목은 최소 3자 이상이어야 합니다'),
  description: z.string().min(10, '설명은 최소 10자 이상이어야 합니다'),
  status: z.enum(['OPEN', 'IN_REVIEW', 'IN_PROGRESS', 'COMPLETED', 'REJECTED']),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
  createdAt: z.date(),
  updatedAt: z.date().optional(),
});

// Type inference
export type Company = z.infer<typeof CompanySchema>;
export type User = z.infer<typeof UserSchema>;
export type Asset = z.infer<typeof AssetSchema>;
export type AssetHistory = z.infer<typeof AssetHistorySchema>;
export type Ticket = z.infer<typeof TicketSchema>;

// Form Schemas
export const AssetFormSchema = AssetSchema.omit({
  id: true,
  companyId: true,
  qrCodeUrl: true,
  assignedUserName: true,
});

export const TicketFormSchema = TicketSchema.omit({
  id: true,
  companyId: true,
  requesterId: true,
  requesterName: true,
  assetName: true,
  createdAt: true,
  updatedAt: true,
});

export const UserInviteSchema = z.object({
  email: z.string().email('올바른 이메일 주소를 입력하세요'),
  name: z.string().min(2, '이름은 최소 2자 이상이어야 합니다'),
  role: z.enum(['ADMIN', 'MANAGER', 'MEMBER']),
  department: z.string().optional(),
});

export type AssetFormData = z.infer<typeof AssetFormSchema>;
export type TicketFormData = z.infer<typeof TicketFormSchema>;
export type UserInviteData = z.infer<typeof UserInviteSchema>;
