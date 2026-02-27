UPDATE survey_questions SET question_text = '성별을 선택해 주세요', options = '[{"label":"여성","value":"female","icon":"F"},{"label":"남성","value":"male","icon":"M"}]'::jsonb WHERE display_order = 1;

UPDATE survey_questions SET question_text = '연령대를 선택해 주세요', options = '[{"label":"10대","value":"10s"},{"label":"20대","value":"20s"},{"label":"30대","value":"30s"},{"label":"40대","value":"40s"},{"label":"50대 이상","value":"50s_plus"}]'::jsonb WHERE display_order = 2;

UPDATE survey_questions SET question_text = '키를 입력해 주세요' WHERE display_order = 3;

UPDATE survey_questions SET question_text = '현재 체중을 입력해 주세요' WHERE display_order = 4;

UPDATE survey_questions SET question_text = '목표 체중을 입력해 주세요', motivation_message = '목표를 설정하셨네요! 323과 함께라면 충분히 달성할 수 있어요' WHERE display_order = 5;

UPDATE survey_questions SET question_text = '현재 본인의 체형은 어떤가요?', options = '[{"label":"마른 편","value":"slim"},{"label":"보통","value":"average"},{"label":"살짝 통통","value":"chubby"},{"label":"많이 통통","value":"overweight"}]'::jsonb WHERE display_order = 6;

UPDATE survey_questions SET question_text = '현재 운동을 하고 계신가요?', options = '[{"label":"전혀 안 함","value":"never"},{"label":"가끔 (월 1~2회)","value":"rarely"},{"label":"보통 (주 1~2회)","value":"sometimes"},{"label":"규칙적 (주 3회 이상)","value":"regular"}]'::jsonb WHERE display_order = 7;

UPDATE survey_questions SET question_text = '홈트레이닝 경험이 있으신가요?', options = '[{"label":"처음이에요","value":"beginner"},{"label":"몇 번 해봤어요","value":"tried"},{"label":"꾸준히 하고 있어요","value":"regular"}]'::jsonb WHERE display_order = 8;

UPDATE survey_questions SET question_text = '운동할 때 불편하거나 아픈 부위가 있나요? (복수 선택 가능)', options = '[{"label":"허리","value":"back"},{"label":"무릎","value":"knee"},{"label":"어깨","value":"shoulder"},{"label":"목","value":"neck"},{"label":"손목","value":"wrist"},{"label":"없어요","value":"none"}]'::jsonb, motivation_message = '불편한 부위를 알려주셔서 감사해요. 안전한 운동을 추천해 드릴게요!' WHERE display_order = 9;

UPDATE survey_questions SET question_text = '가장 중요한 운동 목표는 무엇인가요?', options = '[{"label":"체중 감량","value":"weight_loss"},{"label":"체형 관리","value":"body_shape"},{"label":"체력 향상","value":"fitness"},{"label":"스트레스 해소","value":"stress_relief"},{"label":"건강 유지","value":"health"}]'::jsonb WHERE display_order = 10;

UPDATE survey_questions SET question_text = '집중하고 싶은 부위를 선택해 주세요 (최대 3개)', options = '[{"label":"복부/옆구리","value":"belly"},{"label":"허벅지/다리","value":"thigh"},{"label":"엉덩이/힙","value":"hip"},{"label":"팔뚝","value":"arm"},{"label":"등/허리 라인","value":"back"},{"label":"전신","value":"full_body"}]'::jsonb WHERE display_order = 11;

UPDATE survey_questions SET question_text = '목표 기간은 어느 정도인가요?', options = '[{"label":"2주","value":"2weeks"},{"label":"4주","value":"4weeks"},{"label":"8주","value":"8weeks"},{"label":"12주 이상","value":"12weeks_plus"}]'::jsonb WHERE display_order = 12;

UPDATE survey_questions SET question_text = '평소 일상에서의 활동량은 어떤가요?', options = '[{"label":"주로 앉아서 생활","value":"sedentary"},{"label":"서서 일할 때가 많아요","value":"standing"},{"label":"돌아다니며 활동적","value":"active"},{"label":"주로 집에서 생활","value":"home"}]'::jsonb WHERE display_order = 13;

UPDATE survey_questions SET question_text = '하루 평균 수면 시간은 얼마나 되나요?', options = '[{"label":"5시간 미만","value":"under_5"},{"label":"5~6시간","value":"5to6"},{"label":"7~8시간","value":"7to8"},{"label":"8시간 이상","value":"over_8"}]'::jsonb WHERE display_order = 14;

UPDATE survey_questions SET question_text = '하루 수분 섭취량은 어느 정도인가요?', options = '[{"label":"거의 안 마셔요","value":"rarely"},{"label":"500ml 정도","value":"500ml"},{"label":"1L 정도","value":"1L"},{"label":"2L 이상","value":"2L_plus"}]'::jsonb WHERE display_order = 15;

UPDATE survey_questions SET question_text = '현재 식단 관리를 하고 계신가요?', options = '[{"label":"전혀 안 해요","value":"none"},{"label":"가끔 신경 써요","value":"sometimes"},{"label":"꾸준히 하고 있어요","value":"regular"},{"label":"엄격하게 관리 중","value":"strict"}]'::jsonb WHERE display_order = 16;

UPDATE survey_questions SET question_text = '식사를 거르는 편인가요?', options = '[{"label":"거의 매일 거름","value":"always_skip"},{"label":"자주 거르는 편","value":"often_skip"},{"label":"가끔 거름","value":"sometimes_skip"},{"label":"규칙적으로 먹어요","value":"regular"}]'::jsonb WHERE display_order = 17;

UPDATE survey_questions SET question_text = '가장 참기 어려운 음식이 있나요?', options = '[{"label":"디저트/달달한 것","value":"sweets"},{"label":"야식/짭짤한 것","value":"salty_snacks"},{"label":"탄수화물 (빵, 면, 밥)","value":"carbs"},{"label":"카페인 음료","value":"caffeine"},{"label":"없어요","value":"none"}]'::jsonb, motivation_message = '식욕의 패턴을 아는 것이 관리의 첫 걸음이에요!' WHERE display_order = 18;

UPDATE products SET name = '루틴 스터디', description = '홈트레이닝을 처음 시작하는 분들을 위한 30일 기초 루틴 프로그램입니다.' WHERE display_order = 1;
UPDATE products SET name = '루틴 플러스', description = '부위별 집중 트레이닝과 소도구를 활용한 프리미엄 홈트 프로그램입니다.' WHERE display_order = 2;
UPDATE products SET name = '단백질 쉐이크', description = '운동 후 근육 회복을 위한 고단백 쉐이크입니다.' WHERE display_order = 3;
UPDATE products SET name = '요가매트 + 밴드 세트', description = '홈트레이닝 필수 아이템! 미끄럼 방지 요가매트와 3단계 저항 밴드 세트입니다.' WHERE display_order = 4;
