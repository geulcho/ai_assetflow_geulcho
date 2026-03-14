import { useState } from 'react';
import { Link } from 'react-router';
import { Plus, Search, Filter } from 'lucide-react';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { useTickets } from '../../hooks/use-data';
import type { Ticket } from '../types';

export function Tickets() {
  const { data: tickets } = useTickets();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredTickets = tickets.filter((ticket) => {
    const matchesSearch =
      ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.requesterName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || ticket.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const openTickets = filteredTickets.filter(
    (t) => t.status === 'OPEN' || t.status === 'IN_REVIEW' || t.status === 'IN_PROGRESS'
  );
  const completedTickets = filteredTickets.filter((t) => t.status === 'COMPLETED');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">티켓 관리</h1>
          <p className="mt-1 text-sm text-gray-600">
            전체 {tickets.length}개의 티켓이 등록되어 있습니다
          </p>
        </div>
        <Link to="/tickets/new">
          <Button size="sm">
            <Plus className="w-4 h-4 mr-2" />
            티켓 생성
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="text"
                placeholder="제목, 요청자 검색..."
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
                <SelectItem value="OPEN">접수</SelectItem>
                <SelectItem value="IN_REVIEW">검토 중</SelectItem>
                <SelectItem value="IN_PROGRESS">처리 중</SelectItem>
                <SelectItem value="COMPLETED">완료</SelectItem>
                <SelectItem value="REJECTED">반려</SelectItem>
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('all');
              }}
            >
              <Filter className="w-4 h-4 mr-2" />
              필터 초기화
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tickets Tabs */}
      <Tabs defaultValue="open" className="w-full">
        <TabsList>
          <TabsTrigger value="open">
            처리 중 ({openTickets.length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            완료됨 ({completedTickets.length})
          </TabsTrigger>
          <TabsTrigger value="all">
            전체 ({filteredTickets.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="open" className="mt-6">
          <TicketTable tickets={openTickets} />
        </TabsContent>

        <TabsContent value="completed" className="mt-6">
          <TicketTable tickets={completedTickets} />
        </TabsContent>

        <TabsContent value="all" className="mt-6">
          <TicketTable tickets={filteredTickets} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function TicketTable({ tickets }: { tickets: Ticket[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>티켓 목록</CardTitle>
        <CardDescription>{tickets.length}개의 티켓</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>제목</TableHead>
                <TableHead>요청자</TableHead>
                <TableHead>관련 자산</TableHead>
                <TableHead>우선순위</TableHead>
                <TableHead>상태</TableHead>
                <TableHead>생성일</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tickets.length > 0 ? (
                tickets.map((ticket) => (
                  <TableRow key={ticket.id} className="hover:bg-gray-50">
                    <TableCell>
                      <div className="font-medium text-gray-900">{ticket.title}</div>
                      <div className="text-sm text-gray-500 mt-1 line-clamp-1">
                        {ticket.description}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-gray-900">{ticket.requesterName}</span>
                    </TableCell>
                    <TableCell>
                      {ticket.assetName ? (
                        <span className="text-sm text-gray-900">{ticket.assetName}</span>
                      ) : (
                        <span className="text-sm text-gray-400">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      {ticket.priority && (
                        <Badge variant={getPriorityVariant(ticket.priority)}>
                          {getPriorityName(ticket.priority)}
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(ticket.status)}>
                        {getStatusName(ticket.status)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-gray-600">
                        {ticket.createdAt.toLocaleDateString('ko-KR')}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Link to={`/tickets/${ticket.id}`}>
                        <Button variant="ghost" size="sm">
                          상세
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                    티켓이 없습니다
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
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
