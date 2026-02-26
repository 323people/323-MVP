# 323 Vercel 배포 가이드

이 문서는 323 플랫폼을 Vercel에 배포하는 방법을 안내합니다.

---

## 사전 준비

- GitHub 계정
- Vercel 계정 (https://vercel.com - GitHub으로 가입 가능)
- 환경 설정 완료 (SETUP_GUIDE.md 참고)

---

## 1단계: GitHub 저장소 생성

1. https://github.com 에서 **New repository** 클릭
2. Repository name: `323-platform` (자유)
3. **Private** 선택 (코드 비공개)
4. **Create repository** 클릭
5. 터미널에서 아래 명령어 실행:

```bash
cd 323-MVP
git remote add origin https://github.com/YOUR_USERNAME/323-platform.git
git push -u origin master
```

---

## 2단계: Vercel 프로젝트 생성

1. https://vercel.com 로그인
2. **Add New...** > **Project** 클릭
3. **Import Git Repository** 에서 방금 만든 저장소 선택
4. **Import** 클릭

---

## 3단계: 환경 변수 설정

Vercel 프로젝트 설정에서 **Environment Variables**에 아래 값들을 추가:

| 변수명 | 값 |
|--------|-----|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase 프로젝트 URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key |
| `GOOGLE_AI_API_KEY` | Gemini API 키 |
| `ANTHROPIC_API_KEY` | Claude API 키 (선택) |
| `NEXT_PUBLIC_APP_URL` | 배포된 사이트 URL (예: https://323-platform.vercel.app) |
| `AI_PRIMARY_MODEL` | `gemini-2.0-flash` |
| `AI_QUALITY_MODEL` | `claude-opus-4-6` |

> `.env.local` 파일의 내용을 그대로 옮기면 됩니다.

---

## 4단계: 배포

1. 환경 변수 설정 후 **Deploy** 클릭
2. 빌드 완료까지 약 1~2분 소요
3. 배포 완료 시 `https://323-platform.vercel.app` 같은 URL 생성

---

## 5단계: Supabase 리다이렉트 URL 업데이트

배포 후 Supabase 설정을 업데이트해야 로그인이 정상 동작합니다.

1. Supabase 대시보드 > **Authentication** > **URL Configuration**
2. **Site URL**: 배포된 Vercel URL로 변경
3. **Redirect URLs**에 추가:
   - `https://your-domain.vercel.app/**`

### 카카오 로그인 사용 시

카카오 개발자 콘솔에서도 리다이렉트 URI 업데이트:
- `https://[your-supabase-ref].supabase.co/auth/v1/callback`

---

## 6단계: 커스텀 도메인 연결 (선택)

1. Vercel 프로젝트 **Settings** > **Domains**
2. 원하는 도메인 입력 (예: `323.co.kr`)
3. 표시되는 DNS 레코드를 도메인 관리 업체에서 설정
4. SSL 인증서는 Vercel이 자동 발급

---

## 자동 배포

GitHub에 코드를 push하면 Vercel이 자동으로 빌드 & 배포합니다.

- `master` 브랜치 push = **프로덕션 배포**
- 다른 브랜치 push = **프리뷰 배포** (별도 URL 생성)

---

## 배포 후 확인 사항

- [ ] 메인 페이지 정상 로딩
- [ ] 설문 시작 & 완료 동작
- [ ] AI 추천 결과 생성
- [ ] 채팅 기능 동작
- [ ] 로그인/회원가입 동작
- [ ] 관리자 페이지 접속
- [ ] 상품 페이지 로딩

---

## 문제가 발생하면

[TROUBLESHOOTING.md](TROUBLESHOOTING.md)를 참고하세요.
