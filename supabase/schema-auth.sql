-- Auth 관련 스키마 추가 (기존 schema.sql 실행 후 실행)
-- Supabase SQL Editor에서 실행

-- 1. users 테이블에 auth_id 추가 (기존 테이블이 있다면)
ALTER TABLE users ADD COLUMN IF NOT EXISTS auth_id UUID UNIQUE;

-- 2. companies 테이블에 join_code 추가 (초대/가입 코드)
ALTER TABLE companies ADD COLUMN IF NOT EXISTS join_code TEXT UNIQUE;

-- 3. auth_id로 사용자 조회 함수
-- (클라이언트에서 auth_id = auth.user.id 로 조회)
