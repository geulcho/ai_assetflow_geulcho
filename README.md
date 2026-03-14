# UI Design for AssetFlow

This is a code bundle for UI Design for AssetFlow. The original project is available at https://www.figma.com/design/EjFpn7ueQXPo1AFpiEqVg3/UI-Design-for-AssetFlow.

## Running the code

1. `npm i` - 의존성 설치
2. `npm run dev` - 개발 서버 실행

## Supabase 연동 (선택)

실제 데이터베이스를 사용하려면:

1. [Supabase](https://supabase.com)에서 프로젝트 생성
2. Authentication → Providers → Email 사용 설정
3. `.env.example`을 `.env`로 복사 후 Supabase URL과 Anon Key 입력
4. Supabase SQL Editor에서 `supabase/schema.sql` 실행
5. 이어서 `supabase/seed.sql` 실행 (예시 데이터 삽입)
6. `npm run dev`로 앱 실행

### 회원가입 / 로그인
- **회원가입**: 새 회사 생성 또는 가입 코드(DEMO2024)로 기존 회사 합류
- **로그인**: 이메일 + 비밀번호
- **데이터 분리**: 같은 회사 소속 사용자만 해당 회사의 자산·티켓·멤버 조회

Supabase 미설정 시 모의 데이터로 동작합니다.
  