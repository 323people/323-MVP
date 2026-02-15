#!/bin/bash
echo "323 MVP 초기 설정을 시작합니다..."
echo ""

# .env.local 확인
if [ ! -f .env.local ]; then
  echo ".env.example을 .env.local로 복사합니다."
  cp .env.example .env.local
  echo ""
  echo "[!] .env.local 파일을 열어 실제 API 키를 입력해주세요!"
  echo ""
fi

# 의존성 설치
echo "패키지를 설치합니다..."
npm install

# DB 마이그레이션 안내
echo ""
echo "설치 완료!"
echo ""
echo "다음 단계:"
echo "  1. .env.local 파일에 Supabase / AI API 키 입력"
echo "  2. Supabase에서 supabase/schema.sql 실행 (SQL Editor에 복사-붙여넣기)"
echo "  3. Supabase에서 supabase/seed.sql 실행"
echo "  4. npm run dev 로 개발 서버 실행"
echo ""
echo "자세한 가이드: docs/SETUP_GUIDE.md"
