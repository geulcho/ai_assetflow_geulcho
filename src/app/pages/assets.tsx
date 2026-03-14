import { useState } from 'react';
import { Link } from 'react-router';
import { Plus, Search, Filter, Download, QrCode } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { useAssets } from '../../hooks/use-data';
import { calculateDepreciation } from '../lib/mock-data';
import type { Asset } from '../types';

export function Assets() {
  const { data: assets, loading } = useAssets();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const filteredAssets = assets.filter((asset) => {
    const matchesSearch =
      asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.serialNumber?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || asset.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || asset.category === categoryFilter;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">자산 관리</h1>
          <p className="mt-1 text-sm text-gray-600">
            전체 {assets.length}개의 자산이 등록되어 있습니다
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            내보내기
          </Button>
          <Link to="/assets/new">
            <Button size="sm">
              <Plus className="w-4 h-4 mr-2" />
              자산 등록
            </Button>
          </Link>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="text"
                placeholder="자산명, 시리얼 번호 검색..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="상태 전체" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">상태 전체</SelectItem>
                <SelectItem value="AVAILABLE">대기</SelectItem>
                <SelectItem value="ASSIGNED">사용 중</SelectItem>
                <SelectItem value="IN_REPAIR">수리 중</SelectItem>
                <SelectItem value="DISPOSED">폐기</SelectItem>
              </SelectContent>
            </Select>

            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger>
                <SelectValue placeholder="카테고리 전체" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">카테고리 전체</SelectItem>
                <SelectItem value="PC_LAPTOP">PC/노트북</SelectItem>
                <SelectItem value="MONITOR">모니터</SelectItem>
                <SelectItem value="OFFICE_SUPPLIES">사무용품</SelectItem>
                <SelectItem value="FURNITURE">가구</SelectItem>
                <SelectItem value="DOMAIN">도메인</SelectItem>
                <SelectItem value="SOFTWARE_LICENSE">SW 라이선스</SelectItem>
                <SelectItem value="SAAS_SUBSCRIPTION">SaaS 구독</SelectItem>
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('all');
                setCategoryFilter('all');
              }}
            >
              <Filter className="w-4 h-4 mr-2" />
              필터 초기화
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Assets Table */}
      <Card>
        <CardHeader>
          <CardTitle>자산 목록</CardTitle>
          <CardDescription>
            {filteredAssets.length}개의 자산이 검색되었습니다
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>자산명</TableHead>
                  <TableHead>카테고리</TableHead>
                  <TableHead>상태</TableHead>
                  <TableHead>할당 대상</TableHead>
                  <TableHead>구매일</TableHead>
                  <TableHead className="text-right">현재 가치</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAssets.length > 0 ? (
                  filteredAssets.map((asset) => (
                    <TableRow key={asset.id} className="hover:bg-gray-50">
                      <TableCell>
                        <div>
                          <div className="font-medium text-gray-900">{asset.name}</div>
                          {asset.serialNumber && (
                            <div className="text-sm text-gray-500">{asset.serialNumber}</div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{getCategoryName(asset.category)}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusVariant(asset.status)}>
                          {getStatusName(asset.status)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {asset.assignedUserName ? (
                          <span className="text-sm text-gray-900">{asset.assignedUserName}</span>
                        ) : (
                          <span className="text-sm text-gray-400">미할당</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <span className="text-sm text-gray-600">
                          {asset.purchaseDate?.toLocaleDateString('ko-KR') || '-'}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        {asset.purchasePrice ? (
                          <div>
                            <div className="font-medium text-gray-900">
                              ₩
                              {getCurrentValue(asset).toLocaleString('ko-KR', {
                                maximumFractionDigits: 0,
                              })}
                            </div>
                            {asset.usefulLife && asset.purchaseDate && (
                              <div className="text-xs text-gray-500">
                                (감가율{' '}
                                {(
                                  calculateDepreciation(
                                    asset.purchasePrice,
                                    asset.purchaseDate,
                                    asset.usefulLife
                                  ).depreciationRate * 100
                                ).toFixed(0)}
                                %)
                              </div>
                            )}
                          </div>
                        ) : (
                          <span className="text-sm text-gray-400">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Link to={`/assets/${asset.id}`}>
                            <Button variant="ghost" size="sm">
                              상세
                            </Button>
                          </Link>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                      검색 결과가 없습니다
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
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

function getStatusName(status: string): string {
  const names: Record<string, string> = {
    REGISTERED: '등록',
    AVAILABLE: '대기',
    ASSIGNED: '사용 중',
    IN_REPAIR: '수리 중',
    DISPOSED: '폐기',
  };
  return names[status] || status;
}

function getStatusVariant(status: string): 'default' | 'secondary' | 'destructive' | 'outline' {
  const variants: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
    REGISTERED: 'secondary',
    AVAILABLE: 'outline',
    ASSIGNED: 'default',
    IN_REPAIR: 'secondary',
    DISPOSED: 'destructive',
  };
  return variants[status] || 'default';
}

function getCurrentValue(asset: Asset): number {
  if (!asset.purchasePrice) return 0;

  if (asset.usefulLife && asset.purchaseDate) {
    const { currentValue } = calculateDepreciation(
      asset.purchasePrice,
      asset.purchaseDate,
      asset.usefulLife
    );
    return currentValue;
  }

  return asset.purchasePrice;
}
