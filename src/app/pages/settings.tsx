import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Separator } from '../components/ui/separator';
import { Building2, User, Bell, Shield } from 'lucide-react';
import { useAuth } from '../../contexts/auth-context';

export function Settings() {
  const { user } = useAuth();
  const currentUser = user;

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">설정</h1>
        <p className="mt-1 text-sm text-gray-600">계정 및 시스템 설정을 관리합니다</p>
      </div>

      {/* Company Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="w-5 h-5" />
            회사 정보
          </CardTitle>
          <CardDescription>회사의 기본 정보를 관리합니다</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="company-name">회사명</Label>
              <Input id="company-name" defaultValue="AssetFlow Inc." />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company-domain">도메인</Label>
              <Input id="company-domain" defaultValue="assetflow.com" />
            </div>
          </div>
          <Button>변경사항 저장</Button>
        </CardContent>
      </Card>

      {/* Profile Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            프로필 설정
          </CardTitle>
          <CardDescription>개인 프로필 정보를 수정합니다</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="user-name">이름</Label>
              <Input id="user-name" defaultValue={currentUser?.name} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="user-email">이메일</Label>
              <Input
                id="user-email"
                type="email"
                defaultValue={currentUser?.email}
                disabled
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="user-department">부서</Label>
              <Input id="user-department" defaultValue={currentUser?.department} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="user-role">권한</Label>
              <Input
                id="user-role"
                defaultValue={currentUser?.role}
                disabled
                className="bg-gray-50"
              />
            </div>
          </div>
          <Separator />
          <div className="space-y-2">
            <Label htmlFor="current-password">현재 비밀번호</Label>
            <Input id="current-password" type="password" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="new-password">새 비밀번호</Label>
              <Input id="new-password" type="password" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirm-password">비밀번호 확인</Label>
              <Input id="confirm-password" type="password" />
            </div>
          </div>
          <Button>프로필 업데이트</Button>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            알림 설정
          </CardTitle>
          <CardDescription>이메일 및 시스템 알림을 설정합니다</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-gray-900">자산 만료 알림</div>
              <div className="text-sm text-gray-500">
                라이선스 및 도메인 만료 예정 시 알림을 받습니다
              </div>
            </div>
            <Button variant="outline" size="sm">
              활성화
            </Button>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-gray-900">티켓 알림</div>
              <div className="text-sm text-gray-500">
                새로운 티켓이 생성되거나 상태가 변경되면 알림을 받습니다
              </div>
            </div>
            <Button variant="outline" size="sm">
              활성화
            </Button>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-gray-900">멤버 활동 알림</div>
              <div className="text-sm text-gray-500">
                새로운 멤버가 추가되거나 권한이 변경되면 알림을 받습니다
              </div>
            </div>
            <Button variant="outline" size="sm">
              비활성화
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Security Settings */}
      {currentUser?.role === 'ADMIN' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              보안 설정
            </CardTitle>
            <CardDescription>시스템 보안 및 접근 제어 설정</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-gray-900">2단계 인증 (2FA)</div>
                <div className="text-sm text-gray-500">
                  추가 보안 계층을 위해 2단계 인증을 활성화합니다
                </div>
              </div>
              <Button variant="outline" size="sm">
                설정
              </Button>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-gray-900">세션 타임아웃</div>
                <div className="text-sm text-gray-500">
                  비활성 시 자동 로그아웃 시간 설정
                </div>
              </div>
              <Button variant="outline" size="sm">
                30분
              </Button>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-gray-900">IP 접근 제한</div>
                <div className="text-sm text-gray-500">
                  특정 IP 주소에서만 접근 허용
                </div>
              </div>
              <Button variant="outline" size="sm">
                관리
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
