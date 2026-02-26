# 설문 → 결과 → 채팅 전체 데이터 흐름

## 전체 흐름도

```
[설문 18문항 응답]
    ↓
[Zustand Store에 답변 저장 + localStorage 백업]
    ↓
[POST /api/survey] → survey_responses + survey_answers 테이블 저장
    ↓
[POST /api/ai/recommend]
    ├── Supabase에서 system_prompts 로드
    ├── 설문 답변을 프롬프트 변수에 매핑
    ├── BMI/기초대사량/권장 칼로리 계산
    ├── AI API 호출 (Gemini Flash 기본 / Claude Opus 고품질)
    │   ├── 식단 추천 → diet_recommendation JSON
    │   └── 운동 추천 → exercise_recommendation JSON
    ├── JSON 파싱 (실패 시 최대 2회 재시도)
    └── ai_recommendations 테이블 저장
    ↓
[결과 페이지 렌더링 /result]
    ├── 프로필 요약 카드 (프론트 계산: BMI, 기초대사량)
    ├── 식단 탭 (끼니별 카드)
    ├── 운동 탭 (주간 캘린더 + 운동 목록)
    ├── 코칭 탭 (식욕 관리 + 수분 + 수면 팁)
    └── 추천 상품 섹션 (product_recommendation_rules 기반 매칭)
    ↓
[채팅 전환 /chat]
    ├── chat_sessions 테이블에 세션 생성
    ├── 설문 요약 + 추천 결과를 시스템 프롬프트에 주입
    └── 첫 인사 메시지 자동 생성 (사용자 타입별)
    ↓
[채팅 AI 응답]
    ├── 설문 데이터 기반 개인화 응답
    ├── 3~4턴째 자연스러운 상품 추천
    └── chat_messages 테이블에 대화 저장
```

---

## 1단계: 설문 답변 수집

### 데이터 구조
```typescript
// Zustand surveyStore.answers
{
  "q1-uuid": "female",           // 성별
  "q2-uuid": "30s",             // 연령대
  "q3-uuid": 165,               // 키 (cm)
  "q4-uuid": 68,                // 현재 체중 (kg)
  "q5-uuid": 58,                // 목표 체중 (kg)
  "q6-uuid": "chubby",          // 체형
  "q7-uuid": "rarely",          // 운동 빈도
  "q8-uuid": "beginner",        // 홈트 경험
  "q9-uuid": ["knee"],          // 불편 부위
  "q10-uuid": "weight_loss",    // 운동 목표
  "q11-uuid": ["belly", "thigh"], // 집중 부위
  "q12-uuid": "4weeks",         // 목표 기간
  "q13-uuid": "sedentary",      // 활동량
  "q14-uuid": "5to6",           // 수면
  "q15-uuid": "500ml",          // 수분
  "q16-uuid": "sometimes",      // 식단 관리
  "q17-uuid": "sometimes_skip", // 식사 패턴
  "q18-uuid": "sweets"          // 참기 어려운 음식
}
```

---

## 2단계: 프롬프트 변수 매핑

### 설문 답변 → 프롬프트 변수 매핑 테이블

| 프롬프트 변수 | 설문 질문 | 변환 로직 |
|-------------|----------|----------|
| `{{gender}}` | Q1 성별 | value 그대로 ("female" → "여성") |
| `{{age_group}}` | Q2 연령대 | label 매핑 ("30s" → "30대") |
| `{{height}}` | Q3 키 | 숫자 그대로 |
| `{{weight}}` | Q4 체중 | 숫자 그대로 |
| `{{target_weight}}` | Q5 목표 체중 | 숫자 그대로 |
| `{{body_type}}` | Q6 체형 | label 매핑 |
| `{{exercise_frequency}}` | Q7 운동 빈도 | label 매핑 |
| `{{home_training_experience}}` | Q8 홈트 경험 | label 매핑 |
| `{{discomfort_areas}}` | Q9 불편 부위 | 배열 → 콤마 조인 |
| `{{exercise_goal}}` | Q10 운동 목표 | label 매핑 |
| `{{target_areas}}` | Q11 집중 부위 | 배열 → 콤마 조인 |
| `{{goal_period}}` | Q12 목표 기간 | label 매핑 |
| `{{activity_level}}` | Q13 활동량 | label 매핑 |
| `{{sleep_hours}}` | Q14 수면 | label 매핑 |
| `{{water_intake}}` | Q15 수분 | label 매핑 |
| `{{diet_experience}}` | Q16 식단 관리 | label 매핑 |
| `{{meal_regularity}}` | Q17 식사 패턴 | label 매핑 |
| `{{craving_type}}` | Q18 참기 어려운 음식 | label 매핑 |

---

## 3단계: AI 호출 및 결과 저장

### API 호출 흐름
```
1. /api/ai/recommend 호출
2. survey_responses에서 응답 조회
3. survey_questions에서 질문 메타데이터 조회 (옵션 label 매핑용)
4. system_prompts에서 활성 프롬프트 로드
5. 변수 치환 ({{gender}} → "여성")
6. AI API 호출
   - Primary: Gemini Flash (빠르고 저렴)
   - Fallback: Claude Opus (고품질)
7. JSON 파싱
   - 성공 → ai_recommendations 저장
   - 실패 → temperature 0.3으로 낮춰서 재시도 (최대 2회)
8. 응답 반환
```

### ai_recommendations 저장 형식
```json
{
  "recommendation_type": "combined",
  "content": {
    "diet": { "daily_calories": 1800, "meals": [...] },
    "exercise": { "weekly_plan": [...] },
    "profile_summary": {
      "bmi": 24.2,
      "bmr": 1450,
      "daily_calories": 1800,
      "body_type_comment": "관리형 보통 체형"
    }
  }
}
```

---

## 4단계: 결과 페이지 렌더링

### 데이터 소스별 렌더링 매핑

| UI 요소 | 데이터 소스 | 계산 방식 |
|---------|-----------|----------|
| BMI 수치 | Q3(키), Q4(체중) | 체중 / (키m)^2 |
| 기초대사량 | Q1(성별), Q2(나이), Q3, Q4 | 해리스-베네딕트 공식 |
| 일일 칼로리 | AI 응답 | daily_calories |
| 식단 카드 | AI 응답 | meals 배열 |
| 운동 캘린더 | AI 응답 | weekly_plan 배열 |
| 식욕 관리 팁 | AI 응답 | appetite_management_tip |
| 상품 추천 | DB 규칙 매칭 | product_recommendation_rules |

### 상품 자동 매칭 로직
```
1. product_recommendation_rules 전체 로드
2. 각 규칙의 condition을 설문 답변과 비교
   - "home_training_experience" == "beginner" → 루틴 스터디
   - "target_areas" includes ["belly", "thigh", "hip"] → 루틴 플러스
3. priority 높은 순으로 정렬
4. 최대 2개 상품 표시
```

---

## 5단계: 채팅 컨텍스트 전달

### 채팅 시스템 프롬프트에 주입되는 데이터
```
{{survey_summary}} =
"30대 여성, 165cm/68kg (목표 58kg), 살짝 통통 체형,
운동 거의 안 함, 홈트 처음, 무릎 불편,
체중 감량 목표, 복부/허벅지 집중, 4주 목표,
주로 앉아서 생활, 5~6시간 수면, 수분 500ml,
가끔 식단 관리, 가끔 식사 거름, 디저트 참기 어려움"

{{diet_recommendation}} = AI 식단 추천 JSON 요약
{{exercise_recommendation}} = AI 운동 추천 JSON 요약
```

### 채팅 세션 생성
```sql
INSERT INTO chat_sessions (user_id, recommendation_id, session_id, status)
VALUES (user_id_or_null, recommendation_uuid, session_id, 'active');
```

### 첫 메시지 생성 로직
```
if (home_training_experience === "beginner") → 타입1 (초보자)
else if (craving_type !== "none") → 타입2 (식단 고민)
else → 타입3 (경험자)
```
