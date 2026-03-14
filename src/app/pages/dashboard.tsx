import {
  Package,
  Users,
  AlertCircle,
  TrendingUp,
  CheckCircle,
  Clock,
  XCircle,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import {
  getAssetsByStatus,
  getAssetsByCategory,
  getExpiringAssets,
  getTicketsByStatus,
  calculateDepreciation,
} from '../lib/mock-data';
import { useAssets, useTickets } from '../../hooks/use-data';
import { Link } from 'react-router';
const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export function Dashboard() {
  const { data: assets, loading: assetsLoading } = useAssets();
  const { data: tickets } = useTickets();

  const assetsByStatus = getAssetsByStatus(assets);
  const assetsByCategory = getAssetsByCategory(assets);
  const expiringAssets = getExpiringAssets(assets, 30);
  const ticketsByStatus = getTicketsByStatus(tickets);

  const totalAssets = assets.length;
  const assignedAssets = assetsByStatus.ASSIGNED;
  const availableAssets = assetsByStatus.AVAILABLE;
  const openTickets = ticketsByStatus.OPEN + ticketsByStatus.IN_REVIEW + ticketsByStatus.IN_PROGRESS;

  // Data for charts
  const statusData = [
    { name: '사용 중', value: assetsByStatus.ASSIGNED, color: '#3b82f6' },
    { name: '대기', value: assetsByStatus.AVAILABLE, color: '#10b981' },
    { name: '수리 중', value: assetsByStatus.IN_REPAIR, color: '#f59e0b' },
    { name: '폐기', value: assetsByStatus.DISPOSED, color: '#ef4444' },
  ].filter(item => item.value > 0); // Filter out zero values to avoid duplicate keys

  const categoryData = Object.entries(assetsByCategory)
    .map(([category, count], index) => ({
      id: `${category}-${index}`, // Add unique id
      name: getCategoryName(category),
      count,
    }))
    .filter(item => item.count > 0); // Filter out zero values

  // Calculate total asset value and depreciation
  const totalValue = assets.reduce((sum, asset) => {
    if (asset.purchasePrice) {
      if (asset.usefulLife && asset.purchaseDate) {
        const { currentValue } = calculateDepreciation(
          asset.purchasePrice,
          asset.purchaseDate,
          asset.usefulLife
        );
        return sum + currentValue;
      }
      return sum + asset.purchasePrice;
    }
    return sum;
  }, 0);

  if (assetsLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-gray-500">데이터를 불러오는 중...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">대시보드</h1>
        <p className="mt-1 text-sm text-gray-600">
          자산 현황 및 주요 지표를 한눈에 확인하세요
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">전체 자산</CardTitle>
            <Package className="w-4 h-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold text-gray-900">{totalAssets}</div>
            <p className="text-xs text-gray-500 mt-1">
              <span className="text-green-600">+2</span> 이번 달
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">사용 중</CardTitle>
            <CheckCircle className="w-4 h-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold text-gray-900">{assignedAssets}</div>
            <p className="text-xs text-gray-500 mt-1">
              {((assignedAssets / totalAssets) * 100).toFixed(0)}% 할당률
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">대기 중</CardTitle>
            <Clock className="w-4 h-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold text-gray-900">{availableAssets}</div>
            <p className="text-xs text-gray-500 mt-1">즉시 할당 가능</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">처리 대기 티켓</CardTitle>
            <AlertCircle className="w-4 h-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold text-gray-900">{openTickets}</div>
            <p className="text-xs text-gray-500 mt-1">
              {ticketsByStatus.OPEN}건 신규 접수
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Asset Status Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>자산 상태 분포</CardTitle>
            <CardDescription>현재 자산들의 상태별 현황</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            {statusData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${entry.name}-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500">
                <p>데이터가 없습니다</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Asset Category Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>카테고리별 자산 수량</CardTitle>
            <CardDescription>자산 유형별 분포 현황</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} fontSize={12} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500">
                <p>데이터가 없습니다</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Action Items */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Expiring Assets */}
        <Card>
          <CardHeader>
            <CardTitle>만료 예정 자산</CardTitle>
            <CardDescription>30일 이내 만료되는 라이선스 및 도메인</CardDescription>
          </CardHeader>
          <CardContent>
            {expiringAssets.length > 0 ? (
              <div className="space-y-3">
                {expiringAssets.slice(0, 5).map((asset) => (
                  <div
                    key={asset.id}
                    className="flex items-center justify-between p-3 bg-orange-50 rounded-lg border border-orange-200"
                  >
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{asset.name}</div>
                      <div className="text-sm text-gray-600">
                        만료일: {asset.expirationDate?.toLocaleDateString('ko-KR')}
                      </div>
                    </div>
                    <Badge variant="destructive">
                      {Math.ceil(
                        (asset.expirationDate!.getTime() - new Date().getTime()) /
                          (1000 * 60 * 60 * 24)
                      )}
                      일 남음
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <AlertCircle className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                <p>만료 예정 자산이 없습니다</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Tickets */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>최근 티켓</CardTitle>
              <CardDescription>처리가 필요한 티켓 목록</CardDescription>
            </div>
            <Link to="/tickets">
              <Button variant="outline" size="sm">
                전체 보기
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {tickets.filter((t) => t.status !== 'COMPLETED').length > 0 ? (
              <div className="space-y-3">
                {tickets
                  .filter((t) => t.status !== 'COMPLETED')
                  .slice(0, 5)
                  .map((ticket) => (
                    <Link
                      key={ticket.id}
                      to={`/tickets/${ticket.id}`}
                      className="block p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border border-gray-200"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-gray-900 truncate">{ticket.title}</div>
                          <div className="text-sm text-gray-600 mt-1">
                            {ticket.requesterName} • {ticket.createdAt.toLocaleDateString('ko-KR')}
                          </div>
                        </div>
                        <Badge variant={getTicketStatusVariant(ticket.status)}>
                          {getTicketStatusName(ticket.status)}
                        </Badge>
                      </div>
                    </Link>
                  ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <CheckCircle className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                <p>처리 대기 중인 티켓이 없습니다</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Total Asset Value */}
      <Card>
        <CardHeader>
          <CardTitle>총 자산 가치</CardTitle>
          <CardDescription>감가상각을 반영한 현재 자산 가치</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-baseline gap-2">
            <div className="text-3xl font-semibold text-gray-900">
              ₩{totalValue.toLocaleString('ko-KR', { maximumFractionDigits: 0 })}
            </div>
            <div className="flex items-center gap-1 text-sm text-green-600">
              <TrendingUp className="w-4 h-4" />
              <span>자산 관리 중</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function getCategoryName(category: string): string {
  const names: Record<string, string> = {
    OFFICE_SUPPLIES: '사무용품',
    PC_LAPTOP: 'PC/노트북',
    MONITOR: '모니터',
    FURNITURE: '가구',
    DOMAIN: '도메인',
    SOFTWARE_LICENSE: 'SW 라이선스',
    SAAS_SUBSCRIPTION: 'SaaS 구독',
  };
  return names[category] || category;
}

function getTicketStatusName(status: string): string {
  const names: Record<string, string> = {
    OPEN: '접수',
    IN_REVIEW: '검토 중',
    IN_PROGRESS: '처리 중',
    COMPLETED: '완료',
    REJECTED: '반려',
  };
  return names[status] || status;
}

function getTicketStatusVariant(
  status: string
): 'default' | 'secondary' | 'destructive' | 'outline' {
  const variants: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
    OPEN: 'default',
    IN_REVIEW: 'secondary',
    IN_PROGRESS: 'default',
    COMPLETED: 'outline',
    REJECTED: 'destructive',
  };
  return variants[status] || 'default';
}