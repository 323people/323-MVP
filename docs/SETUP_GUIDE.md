# 323 MVP 환경 설정 가이드

이 문서는 323 플랫폼을 처음 세팅하는 분을 위한 단계별 가이드입니다.

---

## 1. 사전 준비

### Node.js 설치

- https://nodejs.org 에서 **LTS 버전 (18 이상)** 다운로드 & 설치
- 설치 확인: 터미널에서 `node -v` 입력 시 `v18.x.x` 이상 출력

### 코드 에디터 (선택)

- [VS Code](https://code.visualstudio.com/) 추천

---

## 2. Supabase 프로젝트 생성

1. https://supabase.com 에 가입 (GitHub 계정으로 가능)
2. 대시보드에서 **New Project** 클릭
3. 프로젝트 이름: `323-platform` (자유)
4. 데이터베이스 비밀번호 설정 (나중에 필요하니 메모)
5. Region: **Northeast Asia (Seoul)** 선택
6. **Create new project** 클릭 후 약 2분 대기

### API 키 복사

1. 프로젝트 생성 완료 후 왼쪽 메뉴 **Project Settings** > **API** 클릭
2. 아래 3가지를 메모장에 복사해 두세요:
   - **Project URL**: `https://xxxxxxx.supabase.co`
   - **anon public**: `eyJhbGciOi...` (긴 문자열)
   - **service_role**: `eyJhbGciOi...` (긴 문자열, 절대 외부 공개 금지!)

---

## 3. 데이터베이스 설정

1. Supabase 대시보드 왼쪽 메뉴에서 **SQL Editor** 클릭
2. **New query** 클릭

### 스키마 실행

1. 프로젝트 폴더의 `supabase/schema.sql` 파일 내용을 **전체 복사**
2. SQL Editor에 **붙여넣기**
3. **Run** 버튼 클릭
4. "Success. No rows returned" 메시지 확인

### 시드 데이터 실행

1. **New query** 클릭
2. 프로젝트 폴더의 `supabase/seed.sql` 파일 내용을 **전체 복사**
3. SQL Editor에 **붙여넣기**
4. **Run** 버튼 클릭
5. 설문 질문, 시스템 프롬프트, 샘플 상품이 자동 입력됩니다

---

## 4. AI API 키 발급

### Google Gemini (기본 AI - 필수)

1. https://aistudio.google.com 접속 & Google 계정 로그인
2. 좌측 메뉴 **Get API key** 클릭
3. **Create API key** 클릭
4. 생성된 키 복사 (AIza... 로 시작)

### Anthropic Claude (고품질 AI - 선택)

1. https://console.anthropic.com 접속 & 가입
2. 좌측 메뉴 **API Keys** 클릭
3. **Create Key** 클릭
4. 생성된 키 복사 (sk-ant-... 로 시작)
5. 크레딧 충전 필요 (Settings > Billing)

> Gemini만 설정해도 플랫폼은 정상 동작합니다. Claude는 더 높은 품질의 응답이 필요할 때 사용됩니다.

---

## 5. 카카오 로그인 설정 (선택)

카카오 로그인 없이도 이메일 로그인으로 사용 가능합니다.

1. https://developers.kakao.com 접속 & 로그인
2. **내 애플리케이션** > **애플리케이션 추가하기**
3. 앱 이름: `323 플랫폼`, 사업자명 입력 후 저장
4. **앱 키** 탭에서 **REST API 키** 복사
5. **카카오 로그인** 탭에서 **활성화 설정**: ON
6. **Redirect URI** 추가: `https://[your-supabase-ref].supabase.co/auth/v1/callback`
7. Supabase 대시보드 > **Authentication** > **Providers** > **Kakao**
   - **Enable** 체크
   - Client ID: 위에서 복사한 REST API 키
   - Client Secret: 카카오 앱 키의 **보안** 탭에서 확인
   - **Save**

---

## 6. 환경 변수 설정

1. 프로젝트 루트에서 `.env.example` 파일을 `.env.local`로 복사:
   ```
   cp .env.example .env.local
   ```
2. `.env.local` 파일을 열어 아래 값들을 교체:

```env
# --- Supabase ---
NEXT_PUBLIC_SUPABASE_URL=https://[2단계에서 복사한 URL]
NEXT_PUBLIC_SUPABASE_ANON_KEY=[2단계에서 복사한 anon key]
SUPABASE_SERVICE_ROLE_KEY=[2단계에서 복사한 service_role key]

# --- AI API ---
GOOGLE_AI_API_KEY=[4단계에서 복사한 Gemini 키]
ANTHROPIC_API_KEY=[4단계에서 복사한 Claude 키 (없으면 빈칸)]

# --- 앱 설정 ---
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 7. 관리자 계정 설정

1. `npm run dev`로 서버 실행 후 http://localhost:3000/login 에서 이메일로 가입
2. Supabase 대시보드 > **SQL Editor** > **New query**에서 실행:

```sql
UPDATE profiles
SET role = 'admin'
WHERE email = 'your-email@example.com';
```

3. 이제 `/admin` 페이지에 접속할 수 있습니다

---

## 8. 실행

```bash
# 패키지 설치
npm install

# 개발 서버 실행
npm run dev
```

브라우저에서 http://localhost:3000 접속하면 323 플랫폼이 실행됩니다.

---

## 체크리스트

- [ ] Supabase 프로젝트 생성 완료
- [ ] schema.sql 실행 완료
- [ ] seed.sql 실행 완료
- [ ] Gemini API 키 발급 완료
- [ ] .env.local 파일 생성 & 키 입력 완료
- [ ] npm install 완료
- [ ] npm run dev 정상 실행
- [ ] http://localhost:3000 접속 확인
