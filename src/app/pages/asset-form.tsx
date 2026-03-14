import { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, Save } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../components/ui/form';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { AssetFormSchema, type AssetFormData } from '../types';
import { useAssets, useAsset } from '../../hooks/use-data';
import { toast } from 'sonner';

export function AssetForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;
  const { asset } = useAsset(id);

  const form = useForm<AssetFormData>({
    resolver: zodResolver(AssetFormSchema),
    defaultValues: {
      categoryId: '',
      name: '',
      type: 'TANGIBLE',
      category: 'PC_LAPTOP',
      status: 'AVAILABLE',
      purchaseDate: undefined,
      purchasePrice: undefined,
      expirationDate: undefined,
      usefulLife: undefined,
      serialNumber: '',
      description: '',
      assignedUserId: undefined,
      location: '',
    },
  });

  useEffect(() => {
    if (asset && isEdit) {
      form.reset({
        categoryId: asset.categoryId,
        name: asset.name,
        type: asset.type,
        category: asset.category,
        status: asset.status,
        purchaseDate: asset.purchaseDate,
        purchasePrice: asset.purchasePrice,
        expirationDate: asset.expirationDate,
        usefulLife: asset.usefulLife,
        serialNumber: asset.serialNumber || '',
        description: asset.description || '',
        assignedUserId: asset.assignedUserId,
        location: asset.location || '',
      });
    }
  }, [asset, isEdit, form]);

  const onSubmit = (data: AssetFormData) => {
    console.log('Form data:', data);
    
    if (isEdit) {
      toast.success('자산이 수정되었습니다');
    } else {
      toast.success('자산이 등록되었습니다');
    }
    
    navigate('/assets');
  };

  const selectedType = form.watch('type');

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <Link to={isEdit ? `/assets/${id}` : '/assets'}>
          <Button variant="ghost" size="sm" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            {isEdit ? '상세로' : '목록으로'}
          </Button>
        </Link>
        <h1 className="text-2xl font-semibold text-gray-900">
          {isEdit ? '자산 수정' : '자산 등록'}
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          {isEdit ? '자산 정보를 수정합니다' : '새로운 자산을 등록합니다'}
        </p>
      </div>

      {/* Form */}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {/* Basic Info */}
          <Card>
            <CardHeader>
              <CardTitle>기본 정보</CardTitle>
              <CardDescription>자산의 기본 정보를 입력하세요</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>자산명 *</FormLabel>
                      <FormControl>
                        <Input placeholder='예: MacBook Pro 16" M3' {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="serialNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>시리얼 번호</FormLabel>
                      <FormControl>
                        <Input placeholder="예: MBP-2024-001" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>자산 유형 *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="유형 선택" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="TANGIBLE">유형 자산</SelectItem>
                          <SelectItem value="INTANGIBLE">무형 자산</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>카테고리 *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="카테고리 선택" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {selectedType === 'TANGIBLE' ? (
                            <>
                              <SelectItem value="PC_LAPTOP">PC/노트북</SelectItem>
                              <SelectItem value="MONITOR">모니터</SelectItem>
                              <SelectItem value="OFFICE_SUPPLIES">사무용품</SelectItem>
                              <SelectItem value="FURNITURE">가구</SelectItem>
                            </>
                          ) : (
                            <>
                              <SelectItem value="DOMAIN">도메인</SelectItem>
                              <SelectItem value="SOFTWARE_LICENSE">SW 라이선스</SelectItem>
                              <SelectItem value="SAAS_SUBSCRIPTION">SaaS 구독</SelectItem>
                            </>
                          )}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>상태 *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="상태 선택" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="REGISTERED">등록</SelectItem>
                          <SelectItem value="AVAILABLE">대기</SelectItem>
                          <SelectItem value="ASSIGNED">사용 중</SelectItem>
                          <SelectItem value="IN_REPAIR">수리 중</SelectItem>
                          <SelectItem value="DISPOSED">폐기</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {selectedType === 'TANGIBLE' && (
                  <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>위치</FormLabel>
                        <FormControl>
                          <Input placeholder="예: 본사 3층" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
              </div>

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>설명</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="자산에 대한 상세 설명을 입력하세요"
                        rows={3}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          {/* Financial Info */}
          <Card>
            <CardHeader>
              <CardTitle>재무 정보</CardTitle>
              <CardDescription>구매 및 감가상각 정보를 입력하세요</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="purchaseDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>구매일</FormLabel>
                      <FormControl>
                        <Input
                          type="date"
                          {...field}
                          value={
                            field.value instanceof Date
                              ? field.value.toISOString().split('T')[0]
                              : ''
                          }
                          onChange={(e) => {
                            const date = e.target.value ? new Date(e.target.value) : undefined;
                            field.onChange(date);
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="purchasePrice"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>취득가액 (원)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="예: 3500000"
                          {...field}
                          value={field.value || ''}
                          onChange={(e) => {
                            const value = e.target.value ? Number(e.target.value) : undefined;
                            field.onChange(value);
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {selectedType === 'TANGIBLE' && (
                  <FormField
                    control={form.control}
                    name="usefulLife"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>내용연수 (년)</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            placeholder="예: 5"
                            {...field}
                            value={field.value || ''}
                            onChange={(e) => {
                              const value = e.target.value ? Number(e.target.value) : undefined;
                              field.onChange(value);
                            }}
                          />
                        </FormControl>
                        <FormDescription>감가상각 계산에 사용됩니다</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}

                {selectedType === 'INTANGIBLE' && (
                  <FormField
                    control={form.control}
                    name="expirationDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>만료일</FormLabel>
                        <FormControl>
                          <Input
                            type="date"
                            {...field}
                            value={
                              field.value instanceof Date
                                ? field.value.toISOString().split('T')[0]
                                : ''
                            }
                            onChange={(e) => {
                              const date = e.target.value ? new Date(e.target.value) : undefined;
                              field.onChange(date);
                            }}
                          />
                        </FormControl>
                        <FormDescription>라이선스/도메인 만료일</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex gap-4">
            <Button type="submit" className="flex-1 sm:flex-none">
              <Save className="w-4 h-4 mr-2" />
              {isEdit ? '저장' : '등록'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(isEdit ? `/assets/${id}` : '/assets')}
            >
              취소
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}