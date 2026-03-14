import { useParams, Link } from 'react-router';
import { ArrowLeft, User, Package, Calendar, MessageSquare } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Separator } from '../components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Textarea } from '../components/ui/textarea';
import { useEffect } from 'react';
import { useTicket } from '../../hooks/use-data';
import { useState } from 'react';
import { toast } from 'sonner';

export function TicketDetail() {
  const { id } = useParams();
  const { ticket, loading } = useTicket(id);
  const [status, setStatus] = useState(ticket?.status || 'OPEN');
  const [comment, setComment] = useState('');

  useEffect(() => {
    if (ticket) setStatus(ticket.status);
  }, [ticket?.id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-gray-500">로딩 중...</p>
      </div>
    );
  }

  if (!ticket) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">티켓을 찾을 수 없습니다</p>
        <Link to="/tickets">
          <Button className="mt-4" variant="outline">
            목록으로 돌아가기
          </Button>
        </Link>
      </div>
    );
  }

  const handleStatusChange = (newStatus: string) => {
    setStatus(newStatus);
    toast.success('티켓 상태가 변경되었습니다');
  };

  const handleAddComment = () => {
    if (comment.trim()) {
      toast.success('댓글이 추가되었습니다');
      setComment('');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <Link to="/tickets">
          <Button variant="ghost" size="sm" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            목록으로
          </Button>
        </Link>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">{ticket.title}</h1>
            <p className="mt-1 text-sm text-gray-600">티켓 ID: {ticket.id}</p>
          </div>
          <Badge variant={getStatusVariant(status)} className="text-base px-3 py-1">
            {getStatusName(status)}
          </Badge>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left Column - Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Description */}
          <Card>
            <CardHeader>
              <CardTitle>요청 내용</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 whitespace-pre-wrap">{ticket.description}</p>
            </CardContent>
          </Card>

          {/* Comments */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                댓글
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Example comment */}
              <div className="border-l-2 border-blue-200 pl-4 py-2">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-medium text-gray-900">김철수</span>
                  <span className="text-sm text-gray-500">•</span>
                  <span className="text-sm text-gray-500">
                    {new Date().toLocaleDateString('ko-KR')}
                  </span>
                </div>
                <p className="text-gray-700">티켓을 확인했습니다. 처리 중입니다.</p>
              </div>

              <Separator />

              {/* Add comment */}
              <div className="space-y-3">
                <Textarea
                  placeholder="댓글을 입력하세요..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={3}
                />
                <Button onClick={handleAddComment} disabled={!comment.trim()}>
                  댓글 추가
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-6">
          {/* Status Management */}
          <Card>
            <CardHeader>
              <CardTitle>상태 관리</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  티켓 상태
                </label>
                <Select value={status} onValueChange={handleStatusChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="OPEN">접수</SelectItem>
                    <SelectItem value="IN_REVIEW">검토 중</SelectItem>
                    <SelectItem value="IN_PROGRESS">처리 중</SelectItem>
                    <SelectItem value="COMPLETED">완료</SelectItem>
                    <SelectItem value="REJECTED">반려</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Ticket Info */}
          <Card>
            <CardHeader>
              <CardTitle>티켓 정보</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-gray-400 mt-0.5" />
                <div className="flex-1">
                  <div className="text-sm font-medium text-gray-500">요청자</div>
                  <div className="mt-1 text-gray-900">{ticket.requesterName}</div>
                </div>
              </div>

              <Separator />

              {ticket.assetName && (
                <>
                  <div className="flex items-start gap-3">
                    <Package className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-500">관련 자산</div>
                      <div className="mt-1">
                        <Link
                          to={`/assets/${ticket.assetId}`}
                          className="text-blue-600 hover:underline"
                        >
                          {ticket.assetName}
                        </Link>
                      </div>
                    </div>
                  </div>
                  <Separator />
                </>
              )}

              {ticket.priority && (
                <>
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 mt-0.5" />
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-500">우선순위</div>
                      <div className="mt-1">
                        <Badge variant={getPriorityVariant(ticket.priority)}>
                          {getPriorityName(ticket.priority)}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <Separator />
                </>
              )}

              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                <div className="flex-1">
                  <div className="text-sm font-medium text-gray-500">생성일</div>
                  <div className="mt-1 text-gray-900">
                    {ticket.createdAt.toLocaleDateString('ko-KR')}
                  </div>
                </div>
              </div>

              {ticket.updatedAt && (
                <>
                  <Separator />
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-500">마지막 수정</div>
                      <div className="mt-1 text-gray-900">
                        {ticket.updatedAt.toLocaleDateString('ko-KR')}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function getStatusName(status: string): string {
  const names: Record<string, string> = {
    OPEN: '접수',
    IN_REVIEW: '검토 중',
    IN_PROGRESS: '처리 중',
    COMPLETED: '완료',
    REJECTED: '반려',
  };
  return names[status] || status;
}

function getStatusVariant(status: string): 'default' | 'secondary' | 'destructive' | 'outline' {
  const variants: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
    OPEN: 'default',
    IN_REVIEW: 'secondary',
    IN_PROGRESS: 'default',
    COMPLETED: 'outline',
    REJECTED: 'destructive',
  };
  return variants[status] || 'default';
}

function getPriorityName(priority: string): string {
  const names: Record<string, string> = {
    LOW: '낮음',
    MEDIUM: '보통',
    HIGH: '높음',
  };
  return names[priority] || priority;
}

function getPriorityVariant(priority: string): 'default' | 'secondary' | 'destructive' {
  const variants: Record<string, 'default' | 'secondary' | 'destructive'> = {
    LOW: 'secondary',
    MEDIUM: 'default',
    HIGH: 'destructive',
  };
  return variants[priority] || 'default';
}
