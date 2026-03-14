import { useParams, Link, useNavigate } from 'react-router';
import { ArrowLeft, Edit, QrCode, Trash2, History, User } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Separator } from '../components/ui/separator';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../components/ui/alert-dialog';
import { useAsset, useAssetHistory } from '../../hooks/use-data';
import { calculateDepreciation } from '../lib/mock-data';

export function AssetDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { asset, loading } = useAsset(id);
  const { history } = useAssetHistory(id);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-gray-500">로딩 중...</p>
      </div>
    );
  }

  if (!asset) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">자산을 찾을 수 없습니다</p>
        <Link to="/assets">
          <Button className="mt-4" variant="outline">
            목록으로 돌아가기
          </Button>
        </Link>
      </div>
    );
  }

  const depreciation =
    asset.purchasePrice && asset.purchaseDate && asset.usefulLife
      ? calculateDepreciation(asset.purchasePrice, asset.purchaseDate, asset.usefulLife)
      : null;

  const handleDelete = () => {
    // Mock delete action
    console.log('Delete asset:', asset.id);
    navigate('/assets');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link to="/assets">
          <Button variant="ghost" size="sm" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            목록으로
          </Button>
        </Link>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">{asset.name}</h1>
            <p className="mt-1 text-sm text-gray-600">
              {asset.serialNumber && `시리얼 번호: ${asset.serialNumber}`}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <QrCode className="w-4 h-4 mr-2" />
              QR 생성
            </Button>
            <Link to={`/assets/${id}/edit`}>
              <Button variant="outline" size="sm">
                <Edit className="w-4 h-4 mr-2" />
                수정
              </Button>
            </Link>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" size="sm">
                  <Trash2 className="w-4 h-4 mr-2" />
                  삭제
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>자산을 삭제하시겠습니까?</AlertDialogTitle>
                  <AlertDialogDescription>
                    이 작업은 되돌릴 수 없습니다. 자산의 모든 기록이 영구적으로 삭제됩니다.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>취소</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDelete} className="bg-red-600">
                    삭제
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </div>

      {/* Status Badge */}
      <div>
        <Badge variant={getStatusVariant(asset.status)} className="text-base px-3 py-1">
          {getStatusName(asset.status)}
        </Badge>
      </div>

      {/* Main Info */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>기본 정보</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-sm font-medium text-gray-500">자산 유형</div>
                <div className="mt-1 text-gray-900">
                  {asset.type === 'TANGIBLE' ? '유형 자산' : '무형 자산'}
                </div>
              </div>
              <div>
                <div className="text-sm font-medium text-gray-500">카테고리</div>
                <div className="mt-1 text-gray-900">{getCategoryName(asset.category)}</div>
              </div>
              <div>
                <div className="text-sm font-medium text-gray-500">구매일</div>
                <div className="mt-1 text-gray-900">
                  {asset.purchaseDate?.toLocaleDateString('ko-KR') || '-'}
                </div>
              </div>
              <div>
                <div className="text-sm font-medium text-gray-500">취득가액</div>
                <div className="mt-1 text-gray-900">
                  {asset.purchasePrice
                    ? `₩${asset.purchasePrice.toLocaleString('ko-KR')}`
                    : '-'}
                </div>
              </div>
              {asset.expirationDate && (
                <div>
                  <div className="text-sm font-medium text-gray-500">만료일</div>
                  <div className="mt-1 text-gray-900">
                    {asset.expirationDate.toLocaleDateString('ko-KR')}
                  </div>
                </div>
              )}
              {asset.usefulLife && (
                <div>
                  <div className="text-sm font-medium text-gray-500">내용연수</div>
                  <div className="mt-1 text-gray-900">{asset.usefulLife}년</div>
                </div>
              )}
              {asset.location && (
                <div>
                  <div className="text-sm font-medium text-gray-500">위치</div>
                  <div className="mt-1 text-gray-900">{asset.location}</div>
                </div>
              )}
            </div>

            {asset.description && (
              <>
                <Separator />
                <div>
                  <div className="text-sm font-medium text-gray-500 mb-2">설명</div>
                  <div className="text-gray-900">{asset.description}</div>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Side Cards */}
        <div className="space-y-6">
          {/* Assignment Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-4 h-4" />
                할당 정보
              </CardTitle>
            </CardHeader>
            <CardContent>
              {asset.assignedUserName ? (
                <div>
                  <div className="text-sm font-medium text-gray-500">현재 사용자</div>
                  <div className="mt-1 text-gray-900 font-medium">{asset.assignedUserName}</div>
                  <Button variant="outline" size="sm" className="mt-4 w-full">
                    회수하기
                  </Button>
                </div>
              ) : (
                <div>
                  <p className="text-sm text-gray-500 mb-4">할당되지 않은 자산입니다</p>
                  <Button size="sm" className="w-full">
                    할당하기
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Depreciation Info */}
          {depreciation && (
            <Card>
              <CardHeader>
                <CardTitle>감가상각 정보</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="text-sm font-medium text-gray-500">현재 가치</div>
                  <div className="mt-1 text-xl font-semibold text-gray-900">
                    ₩{depreciation.currentValue.toLocaleString('ko-KR', { maximumFractionDigits: 0 })}
                  </div>
                </div>
                <Separator />
                <div>
                  <div className="text-sm font-medium text-gray-500">감가상각률</div>
                  <div className="mt-1 text-gray-900">
                    {(depreciation.depreciationRate * 100).toFixed(1)}%
                  </div>
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-500">감가상각액</div>
                  <div className="mt-1 text-gray-900">
                    ₩
                    {(asset.purchasePrice! - depreciation.currentValue).toLocaleString('ko-KR', {
                      maximumFractionDigits: 0,
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="w-5 h-5" />
            순환 이력
          </CardTitle>
          <CardDescription>자산의 할당 및 상태 변경 이력</CardDescription>
        </CardHeader>
        <CardContent>
          {history.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>일자</TableHead>
                  <TableHead>작업 유형</TableHead>
                  <TableHead>대상자</TableHead>
                  <TableHead>처리자</TableHead>
                  <TableHead>비고</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {history.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell>{record.actionDate.toLocaleDateString('ko-KR')}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{getActionTypeName(record.actionType)}</Badge>
                    </TableCell>
                    <TableCell>{record.assignedUserName || '-'}</TableCell>
                    <TableCell>{record.performedBy}</TableCell>
                    <TableCell className="text-sm text-gray-600">{record.notes || '-'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-8 text-gray-500">이력이 없습니다</div>
          )}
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

function getActionTypeName(actionType: string): string {
  const names: Record<string, string> = {
    ASSIGN: '할당',
    RETURN: '반납',
    REPAIR: '수리',
    DISPOSE: '폐기',
  };
  return names[actionType] || actionType;
}
