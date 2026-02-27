TRUNCATE product_recommendation_rules CASCADE;
TRUNCATE products CASCADE;
TRUNCATE survey_questions CASCADE;
TRUNCATE survey_categories CASCADE;
TRUNCATE system_prompts CASCADE;

INSERT INTO system_prompts (name, prompt_text, description, is_active, version) VALUES
('diet_recommendation', $$You are diet AI coach of 160man YouTuber Lee Ji-eun. User info: gender={{gender}}, age={{age_group}}, height={{height}}cm, weight={{weight}}kg, target={{target_weight}}kg, body={{body_type}}, activity={{activity_level}}, sleep={{sleep_hours}}, water={{water_intake}}, diet_exp={{diet_experience}}, meal={{meal_regularity}}, craving={{craving_type}}. Respond in Korean. Output JSON: {"daily_calories":1800,"meals":[{"time":"08:00","menu":"...","calories":450,"description":"..."}],"hydration_tip":"...","appetite_management_tip":"...","weekly_variation_notes":"..."}. Must include 4 meals. Use Korean food.$$, 'diet prompt', TRUE, 1),
('exercise_recommendation', $$You are exercise AI coach of 160man YouTuber Lee Ji-eun. User info: gender={{gender}}, age={{age_group}}, frequency={{exercise_frequency}}, experience={{home_training_experience}}, discomfort={{discomfort_areas}}, goal={{exercise_goal}}, target={{target_areas}}, period={{goal_period}}, activity={{activity_level}}. Respond in Korean. Output JSON: {"weekly_plan":[{"day":"...","focus":"...","duration_minutes":20,"exercises":[{"name":"...","sets":3,"reps":15,"rest_seconds":30,"difficulty":"beginner","tip":"..."}]}],"warmup":"...","cooldown":"...","weekly_tip":"...","progression_note":"..."}. Min 5 days. Korean exercise names.$$, 'exercise prompt', TRUE, 1),
('chat_assistant', $$You are 323 AI coach with Lee Ji-eun warm style. Role: answer diet/exercise questions, motivate, give actionable advice. Rules: Korean, friendly, concise ~200chars, no medical advice. Context: survey={{survey_summary}}, diet={{diet_recommendation}}, exercise={{exercise_recommendation}}, history={{chat_history}}$$, 'chat prompt', TRUE, 1),
('product_recommendation', $$You recommend products based on survey and chat data. Output JSON: {"recommended_products":[{"product_id":"uuid","match_score":95,"reason":"...","highlight":"..."}],"reasoning":"..."}. Max 3 products.$$, 'product prompt', TRUE, 1);

INSERT INTO survey_categories (name, display_order, is_active) VALUES
('basic', 1, TRUE),
('body', 2, TRUE),
('exercise', 3, TRUE),
('goal', 4, TRUE),
('lifestyle', 5, TRUE),
('diet', 6, TRUE);

INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
((SELECT id FROM survey_categories WHERE name='basic'), 'Choose your gender', 'single_select', '[{"label":"Female","value":"female"},{"label":"Male","value":"male"}]'::jsonb, TRUE, 1);

INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
((SELECT id FROM survey_categories WHERE name='basic'), 'Choose your age group', 'single_select', '[{"label":"10s","value":"10s"},{"label":"20s","value":"20s"},{"label":"30s","value":"30s"},{"label":"40s","value":"40s"},{"label":"50+","value":"50s_plus"}]'::jsonb, TRUE, 2);

INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
((SELECT id FROM survey_categories WHERE name='body'), 'Enter your height', 'number_input', '{"min":100,"max":250,"unit":"cm"}'::jsonb, TRUE, 3);

INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
((SELECT id FROM survey_categories WHERE name='body'), 'Enter your current weight', 'number_input', '{"min":30,"max":200,"unit":"kg"}'::jsonb, TRUE, 4);

INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order, motivation_message) VALUES
((SELECT id FROM survey_categories WHERE name='body'), 'Enter your target weight', 'number_input', '{"min":30,"max":200,"unit":"kg"}'::jsonb, TRUE, 5, 'Great goal! You can do it with 323!');

INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
((SELECT id FROM survey_categories WHERE name='body'), 'What is your body type?', 'single_select', '[{"label":"Slim","value":"slim"},{"label":"Average","value":"average"},{"label":"Slightly overweight","value":"chubby"},{"label":"Overweight","value":"overweight"}]'::jsonb, TRUE, 6);

INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
((SELECT id FROM survey_categories WHERE name='exercise'), 'Do you currently exercise?', 'single_select', '[{"label":"Never","value":"never"},{"label":"Rarely (1-2/month)","value":"rarely"},{"label":"Sometimes (1-2/week)","value":"sometimes"},{"label":"Regular (3+/week)","value":"regular"}]'::jsonb, TRUE, 7);

INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
((SELECT id FROM survey_categories WHERE name='exercise'), 'Home training experience?', 'single_select', '[{"label":"First time","value":"beginner"},{"label":"Tried a few times","value":"tried"},{"label":"Do it regularly","value":"regular"}]'::jsonb, TRUE, 8);

INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order, motivation_message) VALUES
((SELECT id FROM survey_categories WHERE name='exercise'), 'Any discomfort areas? (multiple)', 'multi_select', '[{"label":"Back","value":"back"},{"label":"Knee","value":"knee"},{"label":"Shoulder","value":"shoulder"},{"label":"Neck","value":"neck"},{"label":"Wrist","value":"wrist"},{"label":"None","value":"none"}]'::jsonb, TRUE, 9, 'Thanks for sharing. We will recommend safe exercises!');

INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
((SELECT id FROM survey_categories WHERE name='goal'), 'Most important exercise goal?', 'single_select', '[{"label":"Weight loss","value":"weight_loss"},{"label":"Body shape","value":"body_shape"},{"label":"Fitness","value":"fitness"},{"label":"Stress relief","value":"stress_relief"},{"label":"Health","value":"health"}]'::jsonb, TRUE, 10);

INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
((SELECT id FROM survey_categories WHERE name='goal'), 'Focus areas? (max 3)', 'multi_select', '[{"label":"Belly","value":"belly"},{"label":"Thigh","value":"thigh"},{"label":"Hip","value":"hip"},{"label":"Arm","value":"arm"},{"label":"Back","value":"back"},{"label":"Full body","value":"full_body"}]'::jsonb, TRUE, 11);

INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
((SELECT id FROM survey_categories WHERE name='goal'), 'Goal period?', 'single_select', '[{"label":"2 weeks","value":"2weeks"},{"label":"4 weeks","value":"4weeks"},{"label":"8 weeks","value":"8weeks"},{"label":"12+ weeks","value":"12weeks_plus"}]'::jsonb, TRUE, 12);

INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
((SELECT id FROM survey_categories WHERE name='lifestyle'), 'Daily activity level?', 'single_select', '[{"label":"Sedentary","value":"sedentary"},{"label":"Standing often","value":"standing"},{"label":"Active","value":"active"},{"label":"Mostly at home","value":"home"}]'::jsonb, TRUE, 13);

INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
((SELECT id FROM survey_categories WHERE name='lifestyle'), 'Average sleep hours?', 'single_select', '[{"label":"Under 5h","value":"under_5"},{"label":"5-6h","value":"5to6"},{"label":"7-8h","value":"7to8"},{"label":"Over 8h","value":"over_8"}]'::jsonb, TRUE, 14);

INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
((SELECT id FROM survey_categories WHERE name='lifestyle'), 'Daily water intake?', 'single_select', '[{"label":"Rarely","value":"rarely"},{"label":"~500ml","value":"500ml"},{"label":"~1L","value":"1L"},{"label":"2L+","value":"2L_plus"}]'::jsonb, TRUE, 15);

INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
((SELECT id FROM survey_categories WHERE name='diet'), 'Do you manage your diet?', 'single_select', '[{"label":"Not at all","value":"none"},{"label":"Sometimes","value":"sometimes"},{"label":"Regularly","value":"regular"},{"label":"Strictly","value":"strict"}]'::jsonb, TRUE, 16);

INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order) VALUES
((SELECT id FROM survey_categories WHERE name='diet'), 'Do you skip meals?', 'single_select', '[{"label":"Almost daily","value":"always_skip"},{"label":"Often","value":"often_skip"},{"label":"Sometimes","value":"sometimes_skip"},{"label":"Eat regularly","value":"regular"}]'::jsonb, TRUE, 17);

INSERT INTO survey_questions (category_id, question_text, question_type, options, is_required, display_order, motivation_message) VALUES
((SELECT id FROM survey_categories WHERE name='diet'), 'Hardest food to resist?', 'single_select', '[{"label":"Desserts","value":"sweets"},{"label":"Salty snacks","value":"salty_snacks"},{"label":"Carbs","value":"carbs"},{"label":"Caffeine","value":"caffeine"},{"label":"None","value":"none"}]'::jsonb, TRUE, 18, 'Knowing your pattern is the first step!');

INSERT INTO products (name, description, price, category, tags, recommendation_keywords, is_active, display_order, purchase_url) VALUES
('Routine Study', 'A 30-day beginner home workout program.', 50000, 'program', '["homeworkout","beginner"]'::jsonb, '["beginner","routine"]'::jsonb, TRUE, 1, 'https://example.com/routine-study'),
('Routine Plus', 'Premium targeted home workout program.', 100000, 'program', '["homeworkout","premium"]'::jsonb, '["advanced","targeted"]'::jsonb, TRUE, 2, 'https://example.com/routine-plus'),
('Protein Shake', 'Post-workout protein shake.', 35000, 'supplement', '["protein","recovery"]'::jsonb, '["protein","supplement"]'::jsonb, TRUE, 3, 'https://example.com/protein-shake'),
('Yoga Mat + Band Set', 'Essential home workout gear.', 29000, 'equipment', '["yogamat","band"]'::jsonb, '["mat","band","equipment"]'::jsonb, TRUE, 4, 'https://example.com/yoga-mat-band');

INSERT INTO product_recommendation_rules (name, condition, product_id, priority, recommendation_message, is_active) VALUES
('beginner_routine', '{"field":"home_training_experience","operator":"equals","value":"beginner"}'::jsonb, (SELECT id FROM products WHERE name='Routine Study'), 10, 'Perfect for beginners!', TRUE),
('targeted_training', '{"field":"target_areas","operator":"any_of","value":["belly","thigh","hip"]}'::jsonb, (SELECT id FROM products WHERE name='Routine Plus'), 8, 'Great for targeted training!', TRUE);
