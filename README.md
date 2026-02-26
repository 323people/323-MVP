# 323 - AI 맞춤 건강 관리 플랫폼

> 160만 유튜버 이지은 코치의 AI 맞춤 식단 & 운동 추천 서비스

## 빠른 시작

1. 이 폴더를 받으세요
2. `.env.example`을 `.env.local`로 복사하세요
3. API 키를 입력하세요 (상세 가이드: [docs/SETUP_GUIDE.md](docs/SETUP_GUIDE.md))
4. 터미널에서 실행:
   ```
   npm install
   npm run dev
   ```
5. 브라우저에서 http://localhost:3000 접속

> 또는 원커맨드 셋업: `npm run setup` 실행 후 `.env.local` 파일의 API 키만 입력하세요.

## 주요 기능

| 기능 | 설명 |
|------|------|
| AI 설문 분석 | 15개 질문으로 사용자 건강 프로필 파악 |
| 맞춤 식단 추천 | AI가 분석한 개인 맞춤 3끼 식단 |
| 맞춤 운동 추천 | 주간 운동 루틴 + 난이도별 프로그램 |
| AI 채팅 코칭 | 이지은 코치 스타일의 실시간 AI 상담 |
| 상품 추천 | 맞춤 건강 보조식품 & 운동용품 |
| 관리자 대시보드 | 설문/프롬프트/상품/사용자 통합 관리 |

## 가이드 문서

| 문서 | 내용 |
|------|------|
| [환경 설정 가이드](docs/SETUP_GUIDE.md) | Supabase, AI API 키 설정 방법 |
| [관리자 가이드](docs/ADMIN_GUIDE.md) | 설문/프롬프트/상품 관리 방법 |
| [배포 가이드](docs/DEPLOYMENT_GUIDE.md) | Vercel 배포 방법 |
| [문제 해결](docs/TROUBLESHOOTING.md) | 자주 발생하는 문제와 해결법 |
| [기술 아키텍처](docs/ARCHITECTURE.md) | 개발자용 기술 구조 설명 |

## 기술 스택

- **프레임워크**: Next.js 16 (App Router)
- **데이터베이스**: Supabase (PostgreSQL + Auth + RLS)
- **AI**: Google Gemini 2.0 Flash (기본) + Anthropic Claude (고품질)
- **스타일링**: Tailwind CSS 4 + shadcn/ui
- **상태관리**: Zustand
- **배포**: Vercel

## 프로젝트 구조 (요약)

```
src/
  app/              # 페이지 & API 라우트
    (main)/         # 일반 사용자 페이지 (설문, 결과, 채팅 등)
    (auth)/         # 로그인/회원가입
    admin/          # 관리자 대시보드
    api/            # API 엔드포인트
  components/       # 재사용 UI 컴포넌트
  lib/              # 유틸리티, AI 클라이언트, Supabase 설정
  stores/           # Zustand 전역 상태
  types/            # TypeScript 타입 정의
supabase/
  schema.sql        # 데이터베이스 스키마
  seed.sql          # 초기 데이터 (설문 질문, 프롬프트 등)
```
