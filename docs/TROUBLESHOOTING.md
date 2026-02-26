# 323 문제 해결 가이드

자주 발생하는 문제와 해결 방법을 정리했습니다.

---

## AI 관련

### "AI 응답이 안 나와요"

1. `.env.local`에 API 키가 올바르게 입력되었는지 확인
2. **Gemini**: https://aistudio.google.com 에서 키가 유효한지 확인
3. **Claude**: https://console.anthropic.com 에서 크레딧 잔액 확인
4. 브라우저 개발자 도구(F12) > Network 탭에서 `/api/ai/recommend` 요청의 에러 확인

### "AI 응답이 깨져 보여요"

- AI가 간혹 JSON 형식을 정확히 맞추지 못할 수 있습니다
- 자동 재시도 로직이 있어 보통 2번째 시도에서 성공합니다
- 계속 실패하면 관리자 페이지에서 프롬프트를 확인해 주세요

---

## 로그인 관련

### "로그인이 안 돼요"

1. Supabase 대시보드 > **Authentication** > **Users**에서 사용자 존재 확인
2. 이메일 가입 시 **인증 메일**을 확인했는지 체크
3. Supabase > **Authentication** > **URL Configuration**:
   - Site URL이 현재 접속 URL과 일치하는지 확인
   - Redirect URLs에 현재 URL이 포함되는지 확인

### "카카오 로그인이 안 돼요"

1. Supabase > **Authentication** > **Providers** > **Kakao** 가 Enable 되어있는지 확인
2. 카카오 개발자 콘솔에서:
   - **카카오 로그인** 활성화 여부 확인
   - **Redirect URI**가 `https://[supabase-ref].supabase.co/auth/v1/callback`인지 확인
3. 앱이 **비즈앱** 등록이 필요한 경우가 있습니다 (사용자 수 제한 해제)

---

## 설문 관련

### "설문이 안 보여요"

1. `supabase/seed.sql`이 실행되었는지 확인
2. Supabase > **Table Editor** > `survey_questions` 테이블에 데이터가 있는지 확인
3. 질문의 `is_active` 컬럼이 `true`인지 확인

### "설문 결과가 저장되지 않아요"

1. Supabase > **Table Editor** > `survey_responses` 테이블 확인
2. RLS 정책이 올바르게 적용되었는지 확인 (schema.sql 재실행)
3. 브라우저 개발자 도구(F12) > Network에서 `/api/survey` 요청 에러 확인

---

## 관리자 관련

### "관리자 페이지에 접속할 수 없어요"

1. 로그인한 계정의 role이 `admin`인지 확인:
   ```sql
   SELECT email, role FROM profiles WHERE email = 'your@email.com';
   ```
2. admin이 아니면 변경:
   ```sql
   UPDATE profiles SET role = 'admin' WHERE email = 'your@email.com';
   ```

---

## 빌드 관련

### "npm run build 에러"

1. Node.js 버전 확인: `node -v` (18 이상 필요)
2. 패키지 재설치: `rm -rf node_modules && npm install`
3. 빌드 캐시 삭제: `rm -rf .next && npm run build`

### "폴더 경로에 한국어가 있으면 빌드 실패"

- Turbopack은 한국어 경로에서 오류가 발생할 수 있습니다
- `package.json`의 build 명령에 `--webpack` 플래그가 이미 포함되어 있습니다
- Vercel 배포 시에는 이 문제가 발생하지 않습니다

---

## 기타

### "페이지 새로고침 시 404가 뜨는데요"

- Vercel 배포 시 자동 처리됩니다
- 로컬 개발에서는 `npm run dev`로 실행하면 발생하지 않습니다

### "상품 이미지가 안 보여요"

- 상품의 `image_url`이 유효한 URL인지 확인
- HTTPS URL을 사용해야 합니다
- 외부 이미지 호스팅 서비스(Supabase Storage, Cloudinary 등) 사용 권장

### "모바일에서 레이아웃이 깨져요"

- 지원 기기: iPhone SE(375px) ~ Desktop(1280px+)
- 브라우저 캐시를 지우고 새로고침 해보세요
- 다른 브라우저에서도 동일한 문제인지 확인
