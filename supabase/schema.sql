-- ============================================================
-- 323 MVP Platform - Complete Database Schema
-- Supabase (PostgreSQL) with Row Level Security
-- ============================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- 1. profiles - extends Supabase Auth users
-- ============================================================
CREATE TABLE profiles (
  id          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email       TEXT,
  nickname    TEXT,
  avatar_url  TEXT,
  role        TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 2. survey_categories - categories for survey questions
-- ============================================================
CREATE TABLE survey_categories (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL,
  display_order INT NOT NULL DEFAULT 0,
  is_active     BOOLEAN NOT NULL DEFAULT TRUE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 3. survey_questions - questions managed by admin
-- ============================================================
CREATE TABLE survey_questions (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id         UUID REFERENCES survey_categories(id) ON DELETE SET NULL,
  question_text       TEXT NOT NULL,
  question_type       TEXT NOT NULL CHECK (question_type IN (
                        'single_select', 'multi_select', 'number_input',
                        'text_input', 'body_select', 'slider'
                      )),
  options             JSONB,
  is_required         BOOLEAN NOT NULL DEFAULT TRUE,
  display_order       INT NOT NULL DEFAULT 0,
  condition           JSONB,
  motivation_message  TEXT,
  is_active           BOOLEAN NOT NULL DEFAULT TRUE,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 4. survey_responses - user survey sessions
-- ============================================================
CREATE TABLE survey_responses (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  session_id    TEXT NOT NULL,
  completed_at  TIMESTAMPTZ,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 5. survey_answers - individual answers
-- ============================================================
CREATE TABLE survey_answers (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  response_id  UUID NOT NULL REFERENCES survey_responses(id) ON DELETE CASCADE,
  question_id  UUID NOT NULL REFERENCES survey_questions(id) ON DELETE CASCADE,
  answer       JSONB NOT NULL,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 6. ai_recommendations - AI results
-- ============================================================
CREATE TABLE ai_recommendations (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  response_id         UUID NOT NULL REFERENCES survey_responses(id) ON DELETE CASCADE,
  recommendation_type TEXT NOT NULL CHECK (recommendation_type IN ('diet', 'exercise', 'combined')),
  content             JSONB NOT NULL,
  raw_ai_response     TEXT,
  model_used          TEXT,
  tokens_used         INT,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 7. chat_sessions - chat sessions
-- ============================================================
CREATE TABLE chat_sessions (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id           UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  recommendation_id UUID REFERENCES ai_recommendations(id) ON DELETE SET NULL,
  session_id        TEXT NOT NULL,
  status            TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'closed')),
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 8. chat_messages - messages
-- ============================================================
CREATE TABLE chat_messages (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chat_session_id UUID NOT NULL REFERENCES chat_sessions(id) ON DELETE CASCADE,
  role            TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
  content         TEXT NOT NULL,
  metadata        JSONB,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 9. products - products managed by admin
-- ============================================================
CREATE TABLE products (
  id                     UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name                   TEXT NOT NULL,
  description            TEXT,
  price                  INT NOT NULL DEFAULT 0,
  image_url              TEXT,
  purchase_url           TEXT,
  category               TEXT,
  tags                   JSONB,
  recommendation_keywords JSONB,
  is_active              BOOLEAN NOT NULL DEFAULT TRUE,
  display_order          INT NOT NULL DEFAULT 0,
  created_at             TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at             TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 10. system_prompts - AI prompts managed by admin
-- ============================================================
CREATE TABLE system_prompts (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL UNIQUE,
  prompt_text TEXT NOT NULL,
  description TEXT,
  is_active   BOOLEAN NOT NULL DEFAULT TRUE,
  version     INT NOT NULL DEFAULT 1,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 11. product_recommendation_rules - recommendation rules
-- ============================================================
CREATE TABLE product_recommendation_rules (
  id                     UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name                   TEXT NOT NULL,
  condition              JSONB NOT NULL,
  product_id             UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  priority               INT NOT NULL DEFAULT 0,
  recommendation_message TEXT,
  is_active              BOOLEAN NOT NULL DEFAULT TRUE,
  created_at             TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 12. prompt_versions - prompt version history
-- ============================================================
CREATE TABLE prompt_versions (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  prompt_id   UUID NOT NULL REFERENCES system_prompts(id) ON DELETE CASCADE,
  version     INT NOT NULL,
  prompt_text TEXT NOT NULL,
  changed_by  UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  change_note TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 13. analytics_events - event logging
-- ============================================================
CREATE TABLE analytics_events (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type TEXT NOT NULL,
  user_id    UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  session_id TEXT,
  metadata   JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- ============================================================
-- TRIGGER: Auto-create profile on auth.users insert
-- ============================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, nickname, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data ->> 'nickname', split_part(NEW.email, '@', 1)),
    'user'
  );
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();


-- ============================================================
-- INDEXES
-- ============================================================

-- profiles
CREATE INDEX idx_profiles_role ON profiles(role);

-- survey_categories
CREATE INDEX idx_survey_categories_active_order ON survey_categories(is_active, display_order);

-- survey_questions
CREATE INDEX idx_survey_questions_category ON survey_questions(category_id);
CREATE INDEX idx_survey_questions_active_order ON survey_questions(is_active, display_order);

-- survey_responses
CREATE INDEX idx_survey_responses_user ON survey_responses(user_id);
CREATE INDEX idx_survey_responses_session ON survey_responses(session_id);

-- survey_answers
CREATE INDEX idx_survey_answers_response ON survey_answers(response_id);
CREATE INDEX idx_survey_answers_question ON survey_answers(question_id);

-- ai_recommendations
CREATE INDEX idx_ai_recommendations_user ON ai_recommendations(user_id);
CREATE INDEX idx_ai_recommendations_response ON ai_recommendations(response_id);
CREATE INDEX idx_ai_recommendations_type ON ai_recommendations(recommendation_type);

-- chat_sessions
CREATE INDEX idx_chat_sessions_user ON chat_sessions(user_id);
CREATE INDEX idx_chat_sessions_session ON chat_sessions(session_id);
CREATE INDEX idx_chat_sessions_status ON chat_sessions(status);
CREATE INDEX idx_chat_sessions_recommendation ON chat_sessions(recommendation_id);

-- chat_messages
CREATE INDEX idx_chat_messages_session ON chat_messages(chat_session_id);
CREATE INDEX idx_chat_messages_created ON chat_messages(created_at);

-- products
CREATE INDEX idx_products_active_order ON products(is_active, display_order);
CREATE INDEX idx_products_category ON products(category);

-- system_prompts
CREATE INDEX idx_system_prompts_active ON system_prompts(is_active);

-- product_recommendation_rules
CREATE INDEX idx_product_rules_product ON product_recommendation_rules(product_id);
CREATE INDEX idx_product_rules_active_priority ON product_recommendation_rules(is_active, priority);

-- prompt_versions
CREATE INDEX idx_prompt_versions_prompt ON prompt_versions(prompt_id);
CREATE INDEX idx_prompt_versions_version ON prompt_versions(prompt_id, version);

-- analytics_events
CREATE INDEX idx_analytics_events_type ON analytics_events(event_type);
CREATE INDEX idx_analytics_events_user ON analytics_events(user_id);
CREATE INDEX idx_analytics_events_session ON analytics_events(session_id);
CREATE INDEX idx_analytics_events_created ON analytics_events(created_at);


-- ============================================================
-- ROW LEVEL SECURITY - Enable on ALL tables
-- ============================================================
ALTER TABLE profiles                   ENABLE ROW LEVEL SECURITY;
ALTER TABLE survey_categories          ENABLE ROW LEVEL SECURITY;
ALTER TABLE survey_questions           ENABLE ROW LEVEL SECURITY;
ALTER TABLE survey_responses           ENABLE ROW LEVEL SECURITY;
ALTER TABLE survey_answers             ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_recommendations         ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_sessions              ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages              ENABLE ROW LEVEL SECURITY;
ALTER TABLE products                   ENABLE ROW LEVEL SECURITY;
ALTER TABLE system_prompts             ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_recommendation_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE prompt_versions            ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics_events           ENABLE ROW LEVEL SECURITY;


-- ============================================================
-- RLS POLICIES
-- ============================================================

-- ----------------------------------------------------------
-- profiles
-- ----------------------------------------------------------

-- Users can view their own profile
CREATE POLICY profiles_select_own ON profiles
  FOR SELECT USING (auth.uid() = id);

-- Admins can view all profiles
CREATE POLICY profiles_select_admin ON profiles
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

-- Users can update their own profile
CREATE POLICY profiles_update_own ON profiles
  FOR UPDATE USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Service role can do everything (for trigger / server-side)
CREATE POLICY profiles_service ON profiles
  FOR ALL USING (auth.role() = 'service_role');

-- ----------------------------------------------------------
-- survey_categories
-- ----------------------------------------------------------

-- Anyone (including anon) can view active categories
CREATE POLICY survey_categories_select_active ON survey_categories
  FOR SELECT USING (is_active = TRUE);

-- Service role manages categories (admin writes via server)
CREATE POLICY survey_categories_service ON survey_categories
  FOR ALL USING (auth.role() = 'service_role');

-- ----------------------------------------------------------
-- survey_questions
-- ----------------------------------------------------------

-- Anyone can view active questions
CREATE POLICY survey_questions_select_active ON survey_questions
  FOR SELECT USING (is_active = TRUE);

-- Service role manages questions
CREATE POLICY survey_questions_service ON survey_questions
  FOR ALL USING (auth.role() = 'service_role');

-- ----------------------------------------------------------
-- survey_responses
-- ----------------------------------------------------------

-- Anyone can insert a survey response (anonymous or authenticated)
CREATE POLICY survey_responses_insert ON survey_responses
  FOR INSERT WITH CHECK (TRUE);

-- Users can view their own responses
CREATE POLICY survey_responses_select_own ON survey_responses
  FOR SELECT USING (
    auth.uid() = user_id
    OR (user_id IS NULL AND session_id IS NOT NULL)
  );

-- Service role full access
CREATE POLICY survey_responses_service ON survey_responses
  FOR ALL USING (auth.role() = 'service_role');

-- ----------------------------------------------------------
-- survey_answers
-- ----------------------------------------------------------

-- Anyone can insert answers
CREATE POLICY survey_answers_insert ON survey_answers
  FOR INSERT WITH CHECK (TRUE);

-- Users can view answers belonging to their own responses
CREATE POLICY survey_answers_select_own ON survey_answers
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM survey_responses sr
      WHERE sr.id = response_id AND sr.user_id = auth.uid()
    )
  );

-- Service role full access
CREATE POLICY survey_answers_service ON survey_answers
  FOR ALL USING (auth.role() = 'service_role');

-- ----------------------------------------------------------
-- ai_recommendations
-- ----------------------------------------------------------

-- Anyone can insert (server-side AI calls use service_role, but allow client too)
CREATE POLICY ai_recommendations_insert ON ai_recommendations
  FOR INSERT WITH CHECK (TRUE);

-- Users can view their own recommendations
CREATE POLICY ai_recommendations_select_own ON ai_recommendations
  FOR SELECT USING (
    auth.uid() = user_id
    OR (user_id IS NULL AND EXISTS (
      SELECT 1 FROM survey_responses sr
      WHERE sr.id = response_id AND sr.session_id IS NOT NULL
    ))
  );

-- Service role full access
CREATE POLICY ai_recommendations_service ON ai_recommendations
  FOR ALL USING (auth.role() = 'service_role');

-- ----------------------------------------------------------
-- chat_sessions
-- ----------------------------------------------------------

-- Insert if user_id matches auth.uid() or is null (anonymous)
CREATE POLICY chat_sessions_insert ON chat_sessions
  FOR INSERT WITH CHECK (
    user_id = auth.uid() OR user_id IS NULL
  );

-- Users can view their own chat sessions
CREATE POLICY chat_sessions_select_own ON chat_sessions
  FOR SELECT USING (
    user_id = auth.uid() OR user_id IS NULL
  );

-- Users can update their own chat sessions (e.g. close session)
CREATE POLICY chat_sessions_update_own ON chat_sessions
  FOR UPDATE USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- Service role full access
CREATE POLICY chat_sessions_service ON chat_sessions
  FOR ALL USING (auth.role() = 'service_role');

-- ----------------------------------------------------------
-- chat_messages
-- ----------------------------------------------------------

-- Anyone can insert messages
CREATE POLICY chat_messages_insert ON chat_messages
  FOR INSERT WITH CHECK (TRUE);

-- Users can view messages from their own chat sessions
CREATE POLICY chat_messages_select_own ON chat_messages
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM chat_sessions cs
      WHERE cs.id = chat_session_id
        AND (cs.user_id = auth.uid() OR cs.user_id IS NULL)
    )
  );

-- Service role full access
CREATE POLICY chat_messages_service ON chat_messages
  FOR ALL USING (auth.role() = 'service_role');

-- ----------------------------------------------------------
-- products
-- ----------------------------------------------------------

-- Anyone can view active products
CREATE POLICY products_select_active ON products
  FOR SELECT USING (is_active = TRUE);

-- Service role manages products (admin writes via server)
CREATE POLICY products_service ON products
  FOR ALL USING (auth.role() = 'service_role');

-- ----------------------------------------------------------
-- system_prompts
-- ----------------------------------------------------------

-- No public SELECT - prompt text is loaded server-side only
-- Service role is the only access path
CREATE POLICY system_prompts_service ON system_prompts
  FOR ALL USING (auth.role() = 'service_role');

-- ----------------------------------------------------------
-- product_recommendation_rules
-- ----------------------------------------------------------

-- Service role only for write; allow read for active rules server-side
CREATE POLICY product_rules_service ON product_recommendation_rules
  FOR ALL USING (auth.role() = 'service_role');

-- ----------------------------------------------------------
-- prompt_versions
-- ----------------------------------------------------------

-- Service role only
CREATE POLICY prompt_versions_service ON prompt_versions
  FOR ALL USING (auth.role() = 'service_role');

-- ----------------------------------------------------------
-- analytics_events
-- ----------------------------------------------------------

-- Anyone can insert events (anonymous tracking)
CREATE POLICY analytics_events_insert ON analytics_events
  FOR INSERT WITH CHECK (TRUE);

-- Service role can read all events
CREATE POLICY analytics_events_service ON analytics_events
  FOR ALL USING (auth.role() = 'service_role');
