# 323 기술 아키텍처

개발자를 위한 프로젝트 기술 구조 문서입니다.

---

## 기술 스택

| 분류 | 기술 | 버전 |
|------|------|------|
| 프레임워크 | Next.js (App Router) | 16.1.6 |
| 언어 | TypeScript | 5.x |
| 데이터베이스 | Supabase (PostgreSQL) | - |
| 인증 | Supabase Auth (Email + Kakao OAuth) | - |
| AI (기본) | Google Gemini 2.0 Flash | - |
| AI (고품질) | Anthropic Claude Opus 4.6 | - |
| 스타일링 | Tailwind CSS 4 + shadcn/ui | 4.x |
| 상태관리 | Zustand | 5.x |
| 폼 | React Hook Form + Zod | - |
| 애니메이션 | Framer Motion | 12.x |
| 배포 | Vercel | - |

---

## 폴더 구조

```
323-MVP/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── layout.tsx                # 루트 레이아웃 (폰트, 메타데이터)
│   │   ├── page.tsx                  # 랜딩 페이지 (/)
│   │   ├── not-found.tsx             # 404 페이지
│   │   │
│   │   ├── (main)/                   # 일반 사용자 라우트 그룹
│   │   │   ├── layout.tsx            # Header + Footer + MobileNav
│   │   │   ├── survey/page.tsx       # 설문 페이지
│   │   │   ├── result/page.tsx       # AI 추천 결과
│   │   │   ├── chat/page.tsx         # AI 채팅
│   │   │   ├── products/page.tsx     # 상품 목록
│   │   │   ├── mypage/page.tsx       # 마이페이지
│   │   │   ├── privacy/page.tsx      # 개인정보처리방침
│   │   │   └── terms/page.tsx        # 이용약관
│   │   │
│   │   ├── (auth)/
│   │   │   └── login/page.tsx        # 로그인/회원가입
│   │   │
│   │   ├── admin/                    # 관리자 페이지
│   │   │   ├── layout.tsx            # 사이드바 네비게이션
│   │   │   └── page.tsx              # 대시보드
│   │   │
│   │   └── api/                      # API 라우트
│   │       ├── survey/route.ts       # POST: 설문 응답 저장
│   │       ├── products/route.ts     # GET: 상품 목록
│   │       ├── ai/
│   │       │   ├── recommend/route.ts # POST: AI 추천 생성
│   │       │   ├── result/route.ts    # GET: 추천 결과 조회
│   │       │   └── chat/route.ts      # POST: 스트리밍 채팅
│   │       └── admin/
│   │           └── analytics/route.ts # GET: 관리자 통계
│   │
│   ├── components/
│   │   ├── landing/                  # 랜딩 페이지 섹션 (7개)
│   │   ├── survey/                   # 설문 컴포넌트
│   │   ├── result/                   # 결과 페이지 컴포넌트
│   │   ├── chat/                     # 채팅 컴포넌트
│   │   ├── product/                  # 상품 컴포넌트
│   │   ├── layout/                   # 공통 레이아웃 (Header, Footer 등)
│   │   └── ui/                       # shadcn/ui 기본 컴포넌트
│   │
│   ├── lib/
│   │   ├── ai-client.ts             # AI API 클라이언트 (Gemini + Claude)
│   │   ├── constants.ts             # 앱 상수
│   │   ├── utils.ts                 # cn() 유틸리티
│   │   ├── validators.ts            # Zod 스키마
│   │   └── supabase/
│   │       ├── client.ts            # 브라우저용 Supabase 클라이언트
│   │       ├── server.ts            # 서버용 Supabase 클라이언트
│   │       └── admin.ts             # Service Role 클라이언트
│   │
│   ├── stores/
│   │   ├── surveyStore.ts           # 설문 상태 (Zustand + localStorage)
│   │   └── chatStore.ts             # 채팅 상태
│   │
│   ├── types/
│   │   ├── index.ts                 # 공통 타입
│   │   ├── database.ts              # DB 테이블 타입
│   │   ├── survey.ts                # 설문 타입
│   │   ├── chat.ts                  # 채팅 타입
│   │   ├── product.ts               # 상품 타입
│   │   └── admin.ts                 # 관리자 타입
│   │
│   └── middleware.ts                # 인증 미들웨어
│
├── supabase/
│   ├── schema.sql                   # DB 스키마 (13 테이블 + RLS)
│   └── seed.sql                     # 초기 데이터
│
├── scripts/
│   └── setup.sh                     # 초기 설정 스크립트
│
├── docs/                            # 가이드 문서
├── .env.example                     # 환경 변수 템플릿
└── package.json
```

---

## 데이터베이스 구조

### 테이블 관계도

```
auth.users (Supabase 내장)
  │
  ├── profiles (1:1)
  │     └── role: 'user' | 'admin'
  │
  ├── survey_responses (1:N)
  │     ├── survey_answers (1:N) ─── survey_questions (N:1)
  │     │                                  └── survey_categories (N:1)
  │     └── ai_recommendations (1:N)
  │           └── chat_sessions (1:N)
  │                 └── chat_messages (1:N)
  │
  └── analytics_events (1:N)

products (독립)
  └── product_recommendation_rules (1:N)

system_prompts (독립)
  └── prompt_versions (1:N)
```

### 테이블 요약

| 테이블 | 역할 |
|--------|------|
| `profiles` | 사용자 프로필 (auth.users 확장) |
| `survey_categories` | 설문 카테고리 |
| `survey_questions` | 설문 질문 (관리자 관리) |
| `survey_responses` | 설문 응답 세션 |
| `survey_answers` | 개별 질문 답변 |
| `ai_recommendations` | AI 추천 결과 (식단/운동) |
| `chat_sessions` | 채팅 세션 |
| `chat_messages` | 채팅 메시지 |
| `products` | 상품 정보 |
| `system_prompts` | AI 시스템 프롬프트 |
| `product_recommendation_rules` | 상품 추천 조건 규칙 |
| `prompt_versions` | 프롬프트 변경 이력 |
| `analytics_events` | 이벤트 로그 |

---

## API 엔드포인트

| Method | 경로 | 설명 |
|--------|------|------|
| POST | `/api/survey` | 설문 응답 저장 |
| POST | `/api/ai/recommend` | AI 식단+운동 추천 생성 |
| GET | `/api/ai/result?id=xxx` | 추천 결과 조회 |
| POST | `/api/ai/chat` | AI 채팅 (스트리밍) |
| GET | `/api/products` | 상품 목록 조회 |
| GET | `/api/admin/analytics` | 관리자 통계 |

---

## AI 추천 흐름

```
1. 사용자가 설문 완료
   └── POST /api/survey (응답 저장)

2. 클라이언트가 AI 추천 요청
   └── POST /api/ai/recommend
       ├── DB에서 시스템 프롬프트 로드
       ├── 설문 답변 → 변수 매핑 (ORDER_TO_VARIABLE)
       ├── 프롬프트에 변수 주입 ({{gender}}, {{age}} 등)
       ├── 식단 추천 AI 호출 (비동기)
       ├── 운동 추천 AI 호출 (비동기)
       ├── JSON 응답 파싱 (실패 시 최대 2회 재시도)
       ├── BMI 계산 + 프로필 요약 생성
       └── ai_recommendations 테이블에 저장

3. 결과 페이지에서 표시
   └── GET /api/ai/result?id=xxx
```

---

## AI 채팅 흐름

```
1. 사용자가 메시지 전송
   └── POST /api/ai/chat
       ├── 기존 chat_session 조회 또는 새로 생성
       ├── 최근 대화 이력 로드 (최대 20건)
       ├── 시스템 프롬프트 + 설문 컨텍스트 주입
       ├── AI 스트리밍 호출
       ├── 스트림 분기 (tee)
       │   ├── → 클라이언트 실시간 전송
       │   └── → 백그라운드 DB 저장
       └── 응답 완료
```

---

## 인증 구조

- Supabase Auth 기반 (이메일 + 카카오 OAuth)
- `middleware.ts`에서 세션 갱신 처리
- Server Component에서 `createClient()` → 쿠키 기반 세션 확인
- Client Component에서 `useAuth()` 훅으로 인증 상태 접근
- RLS(Row Level Security)로 데이터 접근 제어

---

## 상태 관리

### surveyStore (Zustand)

- 설문 진행 상태, 현재 단계, 답변 데이터
- `localStorage`에 자동 영속화 (중간 이탈 후 복귀 가능)

### chatStore (Zustand)

- 채팅 메시지 목록, 로딩 상태
- 메모리에만 보관 (새로고침 시 API에서 재로드)

---

## 환경 변수

| 변수 | 용도 | 필수 |
|------|------|------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase 프로젝트 URL | 필수 |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase 공개 키 | 필수 |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase 서버 전용 키 | 필수 |
| `GOOGLE_AI_API_KEY` | Gemini API 키 | 필수 |
| `ANTHROPIC_API_KEY` | Claude API 키 | 선택 |
| `NEXT_PUBLIC_APP_URL` | 앱 URL | 필수 |
| `AI_PRIMARY_MODEL` | 기본 AI 모델 | 선택 |
| `AI_QUALITY_MODEL` | 고품질 AI 모델 | 선택 |
