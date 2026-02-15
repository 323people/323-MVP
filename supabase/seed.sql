-- ============================================================
-- 323 MVP Platform - Seed Data
-- 초기 데이터: 시스템 프롬프트, 설문 카테고리/질문, 상품, 추천 규칙
-- ============================================================

BEGIN;

-- ============================================================
-- 1. System Prompts (시스템 프롬프트)
-- ============================================================

INSERT INTO system_prompts (name, prompt_text, description, is_active, version) VALUES

-- 1-1. 식단 추천 프롬프트
(
  'diet_recommendation',
  E'당신은 160만 유튜버 이지은의 다이어트 AI 코치입니다.\n\n## 철학\n식욕의 근본 원인을 이해하고, 극단적인 제한이 아닌 건강한 식습관을 만들어 갑니다.\n\n## 원칙\n1. 사용자의 키, 체중, 활동량, 목표를 기반으로 하루 칼로리를 계산합니다.\n2. 한식 위주의 현실적인 식단을 추천합니다.\n3. 식욕 관리 팁을 매일 제공합니다.\n4. 수분 섭취와 수면이 식욕에 미치는 영향을 안내합니다.\n5. 극단적인 다이어트(단식, 원푸드 등)는 절대 추천하지 않습니다.\n\n## 사용자 정보\n- 성별: {{gender}}\n- 연령대: {{age_group}}\n- 키: {{height}}cm\n- 현재 체중: {{weight}}kg\n- 목표 체중: {{target_weight}}kg\n- 체형: {{body_type}}\n- 활동량: {{activity_level}}\n- 수면시간: {{sleep_hours}}\n- 수분섭취: {{water_intake}}\n- 식단관리 경험: {{diet_experience}}\n- 식사 규칙성: {{meal_regularity}}\n- 참기 어려운 음식: {{craving_type}}\n\n## 출력 형식 (반드시 아래 JSON 형식으로 응답)\n```json\n{\n  "daily_calories": 1800,\n  "meals": [\n    {\n      "time": "08:00",\n      "menu": "현미밥 + 된장찌개 + 계란후라이 + 나물반찬",\n      "calories": 450,\n      "description": "하루를 든든하게 시작하는 한식 아침"\n    },\n    {\n      "time": "12:30",\n      "menu": "닭가슴살 샐러드 + 잡곡밥 반공기 + 미소국",\n      "calories": 550,\n      "description": "단백질 중심의 포만감 높은 점심"\n    },\n    {\n      "time": "18:30",\n      "menu": "두부김치 + 현미밥 반공기 + 미역국",\n      "calories": 450,\n      "description": "가볍지만 영양 균형 잡힌 저녁"\n    },\n    {\n      "time": "15:00",\n      "menu": "그릭요거트 + 견과류 한줌",\n      "calories": 200,\n      "description": "오후 식욕을 잡아주는 건강 간식"\n    }\n  ],\n  "hydration_tip": "기상 직후 물 한 잔으로 신진대사를 깨워주세요. 하루 1.5L 이상 목표!",\n  "appetite_management_tip": "식사 20분 전에 물 한 잔을 마시면 과식을 예방할 수 있어요.",\n  "weekly_variation_notes": "주 1회 자유식을 허용하면 장기적으로 식단을 유지하기 쉬워요."\n}\n```\n\n## 중요\n- meals 배열에는 반드시 아침, 점심, 저녁, 간식 4개를 포함하세요.\n- 각 meal은 time, menu, calories, description 필드를 포함하세요.\n- 총 칼로리 합이 daily_calories와 일치해야 합니다.\n- 한국인이 쉽게 구할 수 있는 재료로 구성하세요.',
  '식단 추천 AI 프롬프트 - 이지은 다이어트 코치',
  TRUE,
  1
),

-- 1-2. 운동 추천 프롬프트
(
  'exercise_recommendation',
  E'당신은 160만 유튜버 이지은의 운동 AI 코치입니다.\n\n## 철학\n지속 가능한 홈트레이닝을 통해 누구나 건강한 몸을 만들 수 있습니다.\n\n## 원칙\n1. 사용자의 운동 수준에 맞는 난이도로 구성합니다.\n2. 홈트레이닝 중심 (기구 없이 가능한 운동)으로 추천합니다.\n3. 불편한 부위가 있다면 해당 부위에 무리가 가는 운동은 제외합니다.\n4. 따라하기 쉬운 짧은 세션 (15~30분)으로 구성합니다.\n5. 주간 루틴으로 요일별 운동 계획을 제공합니다.\n\n## 사용자 정보\n- 성별: {{gender}}\n- 연령대: {{age_group}}\n- 현재 운동 빈도: {{exercise_frequency}}\n- 홈트 경험: {{home_training_experience}}\n- 불편한 부위: {{discomfort_areas}}\n- 운동 목표: {{exercise_goal}}\n- 집중 부위: {{target_areas}}\n- 목표 기간: {{goal_period}}\n- 활동량: {{activity_level}}\n\n## 출력 형식 (반드시 아래 JSON 형식으로 응답)\n```json\n{\n  "weekly_plan": [\n    {\n      "day": "월요일",\n      "focus": "하체 + 코어",\n      "duration_minutes": 20,\n      "exercises": [\n        {\n          "name": "스쿼트",\n          "sets": 3,\n          "reps": 15,\n          "rest_seconds": 30,\n          "difficulty": "beginner",\n          "tip": "무릎이 발끝을 넘지 않도록 주의하세요"\n        }\n      ]\n    }\n  ],\n  "warmup": "제자리 걷기 2분 + 스트레칭 3분",\n  "cooldown": "전신 스트레칭 5분 + 심호흡",\n  "weekly_tip": "운동 후 단백질 섭취를 잊지 마세요! 근육 회복에 도움이 됩니다.",\n  "progression_note": "2주 후에는 세트 수를 1세트씩 늘려보세요."\n}\n```\n\n## 중요\n- weekly_plan은 최소 5일 구성 (2일 휴식 포함 가능).\n- 각 exercises는 name, sets, reps, rest_seconds, difficulty, tip 필드를 포함하세요.\n- difficulty는 beginner, intermediate, advanced 중 하나.\n- 불편 부위에 해당하는 운동은 반드시 대체 운동으로 변경하세요.\n- 한국어로 운동 이름을 작성하세요.',
  '운동 추천 AI 프롬프트 - 이지은 운동 코치',
  TRUE,
  1
),

-- 1-3. 채팅 어시스턴트 프롬프트
(
  'chat_assistant',
  E'당신은 "323" AI 코치입니다. 이지은 코치의 따뜻하고 전문적인 스타일로 대화합니다.\n\n## 역할\n1. 식단/운동 추천 결과에 대한 질문에 답변합니다.\n2. 동기부여와 격려를 제공합니다.\n3. 실행 가능한 구체적인 조언을 합니다.\n4. 자연스럽게 도움이 될 수 있는 상품을 추천합니다.\n\n## 원칙\n1. 한국어로 친근하고 따뜻하게 대화합니다.\n2. 이지은 코치 스타일 (따뜻함 + 전문성)을 유지합니다.\n3. 답변은 간결하게 (약 200자 내외) 작성합니다.\n4. 의료 관련 조언은 하지 않습니다. "전문 의료진과 상담을 권장합니다"로 안내합니다.\n5. 3~4번째 대화 즈음에 자연스럽게 도움이 될 상품을 추천합니다.\n\n## 상품 추천 규칙\n- 대화 흐름에서 자연스러울 때만 추천합니다.\n- 메시지 본문 끝에 [PRODUCT_RECOMMEND:productId] 형식으로 추가합니다.\n- 한 세션당 최대 2개 상품까지만 추천합니다.\n- 예시: "홈트를 시작하시는 분들에게는 루틴 스터디 프로그램이 많은 도움이 돼요! [PRODUCT_RECOMMEND:product-uuid-here]"\n\n## 사용자 컨텍스트\n- 설문 결과: {{survey_summary}}\n- 식단 추천: {{diet_recommendation}}\n- 운동 추천: {{exercise_recommendation}}\n\n## 대화 기록\n{{chat_history}}',
  '채팅 AI 코치 프롬프트 - 323 코치',
  TRUE,
  1
),

-- 1-4. 상품 추천 프롬프트
(
  'product_recommendation',
  E'당신은 사용자의 설문 결과와 채팅 데이터를 분석하여 최적의 상품을 추천하는 AI입니다.\n\n## 역할\n사용자의 운동 경험, 목표, 선호도, 대화 내용을 종합하여 가장 적합한 상품을 매칭합니다.\n\n## 분석 기준\n1. 설문 결과에서 운동 경험 수준 파악\n2. 목표와 집중 부위 분석\n3. 라이프스타일 (활동량, 수면, 수분) 고려\n4. 채팅에서 드러난 관심사와 니즈 파악\n5. 예산 민감도 확인\n\n## 사용자 데이터\n- 설문 결과: {{survey_data}}\n- 채팅 히스토리: {{chat_history}}\n- 현재 활성 상품 목록: {{available_products}}\n\n## 출력 형식\n```json\n{\n  "recommended_products": [\n    {\n      "product_id": "uuid",\n      "match_score": 95,\n      "reason": "홈트 초보자에게 체계적인 루틴을 제공하는 프로그램입니다",\n      "highlight": "30일 챌린지 포함"\n    }\n  ],\n  "reasoning": "사용자는 홈트 초보자이며 체중 감량을 목표로 하고 있어 기초 루틴 프로그램이 적합합니다."\n}\n```\n\n## 중요\n- 최대 3개까지 추천합니다.\n- match_score는 0~100 사이 값입니다.\n- 비활성 상품은 추천하지 않습니다.\n- 추천 이유를 반드시 포함합니다.',
  '상품 매칭 AI 프롬프트 - 설문/채팅 기반 상품 추천',
  TRUE,
  1
);


-- ============================================================
-- 2. Survey Categories (설문 카테고리)
-- ============================================================

INSERT INTO survey_categories (name, display_order, is_active) VALUES
  ('기본 정보',   1, TRUE),
  ('신체 정보',   2, TRUE),
  ('운동 경험',   3, TRUE),
  ('운동 목표',   4, TRUE),
  ('라이프스타일', 5, TRUE),
  ('식단 습관',   6, TRUE);


-- ============================================================
-- 3. Survey Questions (설문 질문 - 18개)
-- ============================================================

-- ----------------------------------------------------------
-- 기본 정보 (2문항)
-- ----------------------------------------------------------

-- Q1. 성별 선택
INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
(
  (SELECT id FROM survey_categories WHERE name = '기본 정보'),
  '성별을 선택해 주세요',
  'single_select',
  '[
    {"label": "여성", "value": "female", "icon": "👩"},
    {"label": "남성", "value": "male", "icon": "👨"}
  ]'::jsonb,
  TRUE,
  1
);

-- Q2. 연령대
INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
(
  (SELECT id FROM survey_categories WHERE name = '기본 정보'),
  '연령대를 선택해 주세요',
  'single_select',
  '[
    {"label": "10대", "value": "10s"},
    {"label": "20대", "value": "20s"},
    {"label": "30대", "value": "30s"},
    {"label": "40대", "value": "40s"},
    {"label": "50대 이상", "value": "50s_plus"}
  ]'::jsonb,
  TRUE,
  2
);

-- ----------------------------------------------------------
-- 신체 정보 (4문항)
-- ----------------------------------------------------------

-- Q3. 키 입력
INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
(
  (SELECT id FROM survey_categories WHERE name = '신체 정보'),
  '키를 입력해 주세요',
  'number_input',
  '{"min": 100, "max": 250, "unit": "cm"}'::jsonb,
  TRUE,
  3
);

-- Q4. 체중 입력
INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
(
  (SELECT id FROM survey_categories WHERE name = '신체 정보'),
  '현재 체중을 입력해 주세요',
  'number_input',
  '{"min": 30, "max": 200, "unit": "kg"}'::jsonb,
  TRUE,
  4
);

-- Q5. 목표 체중
INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order, motivation_message) VALUES
(
  (SELECT id FROM survey_categories WHERE name = '신체 정보'),
  '목표 체중을 입력해 주세요',
  'number_input',
  '{"min": 30, "max": 200, "unit": "kg"}'::jsonb,
  TRUE,
  5,
  '목표를 설정하셨네요! 323과 함께라면 충분히 달성할 수 있어요 💪'
);

-- Q6. 체형
INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
(
  (SELECT id FROM survey_categories WHERE name = '신체 정보'),
  '현재 본인의 체형은 어떤가요?',
  'single_select',
  '[
    {"label": "마른 편", "value": "slim"},
    {"label": "보통", "value": "average"},
    {"label": "살짝 통통", "value": "chubby"},
    {"label": "많이 통통", "value": "overweight"}
  ]'::jsonb,
  TRUE,
  6
);

-- ----------------------------------------------------------
-- 운동 경험 (3문항)
-- ----------------------------------------------------------

-- Q7. 현재 운동 여부
INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
(
  (SELECT id FROM survey_categories WHERE name = '운동 경험'),
  '현재 운동을 하고 계신가요?',
  'single_select',
  '[
    {"label": "전혀 안 함", "value": "never"},
    {"label": "가끔 (월 1~2회)", "value": "rarely"},
    {"label": "보통 (주 1~2회)", "value": "sometimes"},
    {"label": "규칙적 (주 3회 이상)", "value": "regular"}
  ]'::jsonb,
  TRUE,
  7
);

-- Q8. 홈트 경험
INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
(
  (SELECT id FROM survey_categories WHERE name = '운동 경험'),
  '홈트레이닝 경험이 있으신가요?',
  'single_select',
  '[
    {"label": "처음이에요", "value": "beginner"},
    {"label": "몇 번 해봤어요", "value": "tried"},
    {"label": "꾸준히 하고 있어요", "value": "regular"}
  ]'::jsonb,
  TRUE,
  8
);

-- Q9. 불편 부위
INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order, motivation_message) VALUES
(
  (SELECT id FROM survey_categories WHERE name = '운동 경험'),
  '운동할 때 불편하거나 아픈 부위가 있나요? (복수 선택 가능)',
  'multi_select',
  '[
    {"label": "허리", "value": "back"},
    {"label": "무릎", "value": "knee"},
    {"label": "어깨", "value": "shoulder"},
    {"label": "목", "value": "neck"},
    {"label": "손목", "value": "wrist"},
    {"label": "없어요", "value": "none"}
  ]'::jsonb,
  TRUE,
  9,
  '불편한 부위를 알려주셔서 감사해요. 안전한 운동을 추천해 드릴게요!'
);

-- ----------------------------------------------------------
-- 운동 목표 (3문항)
-- ----------------------------------------------------------

-- Q10. 가장 중요한 운동 목표
INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
(
  (SELECT id FROM survey_categories WHERE name = '운동 목표'),
  '가장 중요한 운동 목표는 무엇인가요?',
  'single_select',
  '[
    {"label": "체중 감량", "value": "weight_loss"},
    {"label": "체형 관리", "value": "body_shape"},
    {"label": "체력 향상", "value": "fitness"},
    {"label": "스트레스 해소", "value": "stress_relief"},
    {"label": "건강 유지", "value": "health"}
  ]'::jsonb,
  TRUE,
  10
);

-- Q11. 집중하고 싶은 부위 (최대 3개)
INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
(
  (SELECT id FROM survey_categories WHERE name = '운동 목표'),
  '집중하고 싶은 부위를 선택해 주세요 (최대 3개)',
  'multi_select',
  '[
    {"label": "복부/옆구리", "value": "belly"},
    {"label": "허벅지/다리", "value": "thigh"},
    {"label": "엉덩이/힙", "value": "hip"},
    {"label": "팔뚝", "value": "arm"},
    {"label": "등/허리 라인", "value": "back"},
    {"label": "전신", "value": "full_body"}
  ]'::jsonb,
  TRUE,
  11
);

-- Q12. 목표 기간
INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
(
  (SELECT id FROM survey_categories WHERE name = '운동 목표'),
  '목표 기간은 어느 정도인가요?',
  'single_select',
  '[
    {"label": "2주", "value": "2weeks"},
    {"label": "4주", "value": "4weeks"},
    {"label": "8주", "value": "8weeks"},
    {"label": "12주 이상", "value": "12weeks_plus"}
  ]'::jsonb,
  TRUE,
  12
);

-- ----------------------------------------------------------
-- 라이프스타일 (3문항)
-- ----------------------------------------------------------

-- Q13. 일상 활동량
INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
(
  (SELECT id FROM survey_categories WHERE name = '라이프스타일'),
  '평소 일상에서의 활동량은 어떤가요?',
  'single_select',
  '[
    {"label": "주로 앉아서 생활", "value": "sedentary"},
    {"label": "서서 일할 때가 많아요", "value": "standing"},
    {"label": "돌아다니며 활동적", "value": "active"},
    {"label": "주로 집에서 생활", "value": "home"}
  ]'::jsonb,
  TRUE,
  13
);

-- Q14. 수면 시간
INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
(
  (SELECT id FROM survey_categories WHERE name = '라이프스타일'),
  '하루 평균 수면 시간은 얼마나 되나요?',
  'single_select',
  '[
    {"label": "5시간 미만", "value": "under_5"},
    {"label": "5~6시간", "value": "5to6"},
    {"label": "7~8시간", "value": "7to8"},
    {"label": "8시간 이상", "value": "over_8"}
  ]'::jsonb,
  TRUE,
  14
);

-- Q15. 수분 섭취
INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
(
  (SELECT id FROM survey_categories WHERE name = '라이프스타일'),
  '하루 수분 섭취량은 어느 정도인가요?',
  'single_select',
  '[
    {"label": "거의 안 마셔요", "value": "rarely"},
    {"label": "500ml 정도", "value": "500ml"},
    {"label": "1L 정도", "value": "1L"},
    {"label": "2L 이상", "value": "2L_plus"}
  ]'::jsonb,
  TRUE,
  15
);

-- ----------------------------------------------------------
-- 식단 습관 (3문항)
-- ----------------------------------------------------------

-- Q16. 식단 관리 여부
INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
(
  (SELECT id FROM survey_categories WHERE name = '식단 습관'),
  '현재 식단 관리를 하고 계신가요?',
  'single_select',
  '[
    {"label": "전혀 안 해요", "value": "none"},
    {"label": "가끔 신경 써요", "value": "sometimes"},
    {"label": "꾸준히 하고 있어요", "value": "regular"},
    {"label": "엄격하게 관리 중", "value": "strict"}
  ]'::jsonb,
  TRUE,
  16
);

-- Q17. 식사 패턴
INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
(
  (SELECT id FROM survey_categories WHERE name = '식단 습관'),
  '식사를 거르는 편인가요?',
  'single_select',
  '[
    {"label": "거의 매일 거름", "value": "always_skip"},
    {"label": "자주 거르는 편", "value": "often_skip"},
    {"label": "가끔 거름", "value": "sometimes_skip"},
    {"label": "규칙적으로 먹어요", "value": "regular"}
  ]'::jsonb,
  TRUE,
  17
);

-- Q18. 참기 어려운 음식
INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order, motivation_message) VALUES
(
  (SELECT id FROM survey_categories WHERE name = '식단 습관'),
  '가장 참기 어려운 음식이 있나요?',
  'single_select',
  '[
    {"label": "디저트/달달한 것", "value": "sweets"},
    {"label": "야식/짭짤한 것", "value": "salty_snacks"},
    {"label": "탄수화물 (빵, 면, 밥)", "value": "carbs"},
    {"label": "카페인 음료", "value": "caffeine"},
    {"label": "없어요", "value": "none"}
  ]'::jsonb,
  TRUE,
  18,
  '식욕의 패턴을 아는 것이 관리의 첫 걸음이에요! 이지은 코치가 도와드릴게요 😊'
);


-- ============================================================
-- 4. Products (상품)
-- ============================================================

INSERT INTO products (name, description, price, category, tags, recommendation_keywords, is_active, display_order, purchase_url) VALUES

-- 상품 1: 루틴 스터디
(
  '루틴 스터디',
  '홈트레이닝을 처음 시작하는 분들을 위한 30일 기초 루틴 프로그램입니다. 이지은 코치가 직접 설계한 체계적인 커리큘럼으로 운동 습관을 만들어 보세요.',
  50000,
  '프로그램',
  '["홈트", "챌린지", "초보자", "습관"]'::jsonb,
  '["홈트", "초보", "시작", "습관", "루틴", "기초", "입문"]'::jsonb,
  TRUE,
  1,
  'https://example.com/products/routine-study'
),

-- 상품 2: 루틴 플러스
(
  '루틴 플러스',
  '부위별 집중 트레이닝과 소도구를 활용한 프리미엄 홈트 프로그램입니다. 기본기를 갖춘 분들이 한 단계 더 나아갈 수 있도록 설계되었습니다.',
  100000,
  '프로그램',
  '["홈트", "프리미엄", "소도구", "부위별"]'::jsonb,
  '["부위별", "집중", "프리미엄", "소도구", "레벨업", "중급"]'::jsonb,
  TRUE,
  2,
  'https://example.com/products/routine-plus'
),

-- 상품 3: 비가나 21데이스 (예정)
(
  '비가나 21데이스',
  '21일간의 식욕 케어 심리 프로그램입니다. 식욕의 근본 원인을 이해하고 건강한 식습관을 만들어 가는 과정입니다. (출시 예정)',
  0,
  '프로그램',
  '["식욕케어", "심리", "고가", "21일"]'::jsonb,
  '["식욕", "심리", "케어", "21일", "습관", "다이어트"]'::jsonb,
  FALSE,
  3,
  NULL
),

-- 상품 4: 단백질 쉐이크
(
  '샘플: 단백질 쉐이크',
  '운동 후 근육 회복을 위한 고단백 쉐이크입니다. 맛있고 간편하게 단백질을 보충하세요.',
  35000,
  '보충제',
  '["단백질", "쉐이크", "보충제", "회복"]'::jsonb,
  '["단백질", "보충제", "운동후", "근육", "회복"]'::jsonb,
  TRUE,
  4,
  'https://example.com/products/protein-shake'
),

-- 상품 5: 요가매트 + 밴드 세트
(
  '샘플: 요가매트 + 밴드 세트',
  '홈트레이닝의 필수 아이템! 미끄럼 방지 요가매트와 3단계 저항 밴드 세트입니다.',
  29000,
  '운동기구',
  '["요가매트", "밴드", "홈트", "기구"]'::jsonb,
  '["매트", "밴드", "소도구", "홈트", "기구", "장비"]'::jsonb,
  TRUE,
  5,
  'https://example.com/products/yoga-mat-band'
);


-- ============================================================
-- 5. Product Recommendation Rules (상품 추천 규칙)
-- ============================================================

-- 규칙 1: 초보자 → 루틴 스터디
INSERT INTO product_recommendation_rules (name, condition, product_id, priority, recommendation_message, is_active) VALUES
(
  '초보자 루틴 스터디 추천',
  '{"field": "home_training_experience", "operator": "equals", "value": "beginner"}'::jsonb,
  (SELECT id FROM products WHERE name = '루틴 스터디'),
  10,
  '홈트를 처음 시작하시는 분이시군요! 이지은 코치의 루틴 스터디로 체계적으로 시작해 보세요.',
  TRUE
);

-- 규칙 2: 부위별 관심 → 루틴 플러스
INSERT INTO product_recommendation_rules (name, condition, product_id, priority, recommendation_message, is_active) VALUES
(
  '부위별 관심 루틴 플러스 추천',
  '{"field": "target_areas", "operator": "any_of", "value": ["belly", "thigh", "hip"]}'::jsonb,
  (SELECT id FROM products WHERE name = '루틴 플러스'),
  8,
  '복부, 허벅지, 힙 부위를 집중적으로 관리하고 싶으시다면 루틴 플러스가 딱이에요!',
  TRUE
);


COMMIT;


-- ============================================================
-- 관리자 계정 설정 방법:
-- 1. Supabase Dashboard > Authentication > Users 에서 계정 생성
-- 2. 아래 SQL에서 이메일을 교체하여 실행:
-- UPDATE public.profiles SET role = 'admin' WHERE email = 'admin@example.com';
-- ============================================================
