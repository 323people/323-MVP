# 323 MVP 데이터베이스 설정 가이드

> 이 가이드는 323 MVP 플랫폼의 데이터베이스를 처음부터 설정하는 방법을 안내합니다.
> 개발 경험이 없어도 따라할 수 있도록 작성되었습니다.

---

## 1단계: Supabase 계정 만들기

1. https://supabase.com 에 접속합니다
2. **GitHub 또는 이메일**로 회원가입합니다
3. 로그인 후 **"New Project"** 버튼을 클릭합니다
4. 아래 정보를 입력합니다:
   - **Project name**: `323-mvp`
   - **Database password**: 안전한 비밀번호를 설정합니다 (반드시 메모해두세요!)
   - **Region**: `Northeast Asia (Tokyo)` 선택
5. **"Create new project"** 버튼을 클릭합니다
6. 약 2분 정도 기다리면 프로젝트가 생성됩니다

> **참고**: Database password는 나중에 직접 데이터베이스에 접속할 때 필요합니다. 안전한 곳에 메모해두세요.

---

## 2단계: API 키 확인하기

1. 왼쪽 메뉴에서 ⚙️ **Project Settings**를 클릭합니다
2. **API** 탭을 클릭합니다
3. 다음 **3가지 값**을 메모합니다:

| 항목 | 설명 | 예시 |
|------|------|------|
| **Project URL** | 프로젝트 주소 | `https://xxxxx.supabase.co` |
| **anon public key** | 공개 API 키 | `eyJhbG...`로 시작하는 긴 문자열 |
| **service_role key** | 관리자 API 키 | `eyJhbG...`로 시작하는 긴 문자열 |

> **주의**: `service_role key`는 관리자 권한이 있는 키입니다. **절대 외부에 노출하지 마세요!** 이 키가 유출되면 데이터베이스의 모든 데이터에 접근할 수 있습니다.

---

## 3단계: 데이터베이스 테이블 만들기

1. 왼쪽 메뉴에서 **SQL Editor**를 클릭합니다
2. **"New query"** 버튼을 클릭합니다
3. 이 폴더에 있는 `schema.sql` 파일을 메모장 등으로 엽니다
4. 파일의 **내용을 전체 복사** (`Ctrl+A` → `Ctrl+C`) 합니다
5. SQL Editor의 입력 창에 **붙여넣기** (`Ctrl+V`) 합니다
6. **"Run"** 버튼을 클릭합니다 (또는 `Ctrl+Enter`)
7. 에러 없이 **"Success"** 메시지가 나오면 성공입니다!

> **확인 방법**: 왼쪽 메뉴의 **Table Editor**를 클릭하면 생성된 테이블 목록을 확인할 수 있습니다.

---

## 4단계: 초기 데이터 넣기

1. SQL Editor에서 **"New query"** 버튼을 클릭합니다
2. 이 폴더에 있는 `seed.sql` 파일을 메모장 등으로 엽니다
3. 파일의 **내용을 전체 복사**해서 붙여넣기 합니다
4. **"Run"** 버튼을 클릭합니다
5. **성공 메시지**를 확인합니다

> **중요**: 반드시 **3단계(schema.sql)를 먼저 실행**한 후에 이 단계를 진행하세요. 테이블이 없으면 데이터를 넣을 수 없습니다.

---

## 5단계: 환경 변수 설정

1. 프로젝트 루트 폴더에서 `.env.example` 파일을 찾습니다
2. 이 파일을 **복사**해서 `.env.local` 이라는 이름으로 저장합니다
3. `.env.local` 파일을 메모장으로 열어 **2단계에서 메모한 값들**을 입력합니다:

```
NEXT_PUBLIC_SUPABASE_URL=여기에_Project_URL_입력
NEXT_PUBLIC_SUPABASE_ANON_KEY=여기에_anon_public_key_입력
SUPABASE_SERVICE_ROLE_KEY=여기에_service_role_key_입력
```

**예시:**

```
NEXT_PUBLIC_SUPABASE_URL=https://abcdefg.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

> **주의**: `.env.local` 파일은 **절대 GitHub에 올리지 마세요.** 이 파일에는 비밀 키가 포함되어 있습니다. (`.gitignore`에 이미 등록되어 있어 실수로 올라가지 않도록 설정되어 있습니다.)

---

## 6단계: 카카오 로그인 설정 (선택사항)

> 카카오 로그인은 나중에 설정해도 됩니다. 기본 이메일/비밀번호 로그인은 별도 설정 없이 작동합니다.

1. https://developers.kakao.com 에 접속하여 **앱을 등록**합니다
2. Supabase Dashboard로 돌아갑니다
3. 왼쪽 메뉴에서 **Authentication** 클릭
4. **Providers** 탭 클릭
5. **Kakao**를 찾아 클릭합니다
6. 카카오 개발자 사이트에서 발급받은 **Client ID**와 **Client Secret**을 입력합니다
7. **Redirect URL**을 복사하여 카카오 개발자 사이트의 Redirect URI에 등록합니다

---

## 7단계: 관리자 계정 만들기

1. Supabase Dashboard에서 왼쪽 메뉴의 **Authentication**을 클릭합니다
2. **Users** 탭을 클릭합니다
3. **"Add user"** > **"Create new user"**를 클릭합니다
4. **이메일**과 **비밀번호**를 입력하고 사용자를 생성합니다
5. 왼쪽 메뉴에서 **SQL Editor**를 클릭합니다
6. **"New query"** 버튼을 클릭합니다
7. 아래 SQL을 입력합니다 (이메일 부분을 방금 입력한 이메일로 바꾸세요):

```sql
UPDATE public.profiles SET role = 'admin' WHERE email = '입력한이메일';
```

**예시:**

```sql
UPDATE public.profiles SET role = 'admin' WHERE email = 'admin@323mvp.com';
```

8. **"Run"** 버튼을 클릭합니다
9. 이제 해당 계정으로 로그인하면 **관리자 권한**으로 접속됩니다

---

## 자주 묻는 질문

### Q: schema.sql 실행 시 에러가 나요

**A:** 이미 테이블이 존재하는 경우에 발생할 수 있습니다. 두 가지 방법 중 하나를 선택하세요:

1. **방법 1**: Supabase에서 새 프로젝트를 만들어 처음부터 다시 시도합니다
2. **방법 2**: SQL Editor에서 아래 명령어를 먼저 실행한 후 다시 시도합니다
   ```sql
   -- 주의: 기존 데이터가 모두 삭제됩니다!
   DROP SCHEMA public CASCADE;
   CREATE SCHEMA public;
   ```

### Q: seed.sql 실행 시 에러가 나요

**A:** `schema.sql`을 먼저 실행했는지 확인하세요. 테이블이 만들어져 있어야 데이터를 넣을 수 있습니다. 반드시 **3단계 → 4단계** 순서로 진행하세요.

### Q: API 키가 어디있나요?

**A:** Supabase Dashboard에서 왼쪽 메뉴 ⚙️ **Project Settings** > **API** 탭에서 확인할 수 있습니다.

### Q: Region을 다른 곳으로 선택했는데 괜찮나요?

**A:** 네, 작동에는 문제가 없습니다. 다만 `Northeast Asia (Tokyo)`가 한국에서 가장 빠른 응답 속도를 제공합니다.

### Q: .env.local 파일이 뭔가요?

**A:** 프로젝트의 비밀 설정값들을 저장하는 파일입니다. 이 파일이 없으면 웹사이트가 데이터베이스에 연결할 수 없습니다.

### Q: 비밀번호를 잊어버렸어요

**A:** Supabase Dashboard > ⚙️ **Project Settings** > **Database** 탭에서 비밀번호를 재설정할 수 있습니다.

---

## 테이블 구조 간단 설명

| 테이블 | 용도 | 비고 |
|--------|------|------|
| `profiles` | 사용자 프로필 | 회원가입 시 자동 생성 |
| `survey_categories` | 설문 카테고리 | 6개 카테고리 |
| `survey_questions` | 설문 질문 | 18개 질문 |
| `survey_responses` | 설문 응답 세션 | 사용자별 설문 세션 |
| `survey_answers` | 개별 답변 | 각 질문에 대한 답변 |
| `ai_recommendations` | AI 추천 결과 | AI가 생성한 추천 내용 |
| `chat_sessions` | 채팅 세션 | AI 채팅 대화방 |
| `chat_messages` | 채팅 메시지 | 개별 채팅 메시지 |
| `products` | 상품 정보 | 추천할 상품 목록 |
| `system_prompts` | AI 시스템 프롬프트 | AI 동작 설정 |
| `product_recommendation_rules` | 상품 추천 규칙 | 추천 로직 규칙 |
| `analytics_events` | 통계 이벤트 | 사용자 행동 분석용 |

---

## 전체 설정 순서 요약

```
1단계: Supabase 계정 만들기 & 프로젝트 생성
    ↓
2단계: API 키 메모하기
    ↓
3단계: schema.sql 실행 (테이블 생성)
    ↓
4단계: seed.sql 실행 (초기 데이터 입력)
    ↓
5단계: .env.local 파일 설정
    ↓
6단계: (선택) 카카오 로그인 설정
    ↓
7단계: 관리자 계정 만들기
    ↓
✅ 설정 완료!
```

---

> 문제가 발생하면 개발팀에 연락해주세요. 스크린샷과 함께 에러 메시지를 공유해주시면 더 빠르게 도움드릴 수 있습니다.
