import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { callAI, type AIMessage } from "@/lib/ai-client";

// 설문 답변 value → 한국어 label 매핑
const VALUE_LABELS: Record<string, Record<string, string>> = {
  gender: { female: "여성", male: "남성" },
  age_group: { "10s": "10대", "20s": "20대", "30s": "30대", "40s": "40대", "50s_plus": "50대 이상" },
  body_type: { slim: "마른 편", average: "보통", chubby: "살짝 통통", overweight: "많이 통통" },
  exercise_frequency: { never: "전혀 안 함", rarely: "가끔 (월 1~2회)", sometimes: "보통 (주 1~2회)", regular: "규칙적 (주 3회 이상)" },
  home_training_experience: { beginner: "처음이에요", tried: "몇 번 해봤어요", regular: "꾸준히 하고 있어요" },
  discomfort: { back: "허리", knee: "무릎", shoulder: "어깨", neck: "목", wrist: "손목", none: "없어요" },
  exercise_goal: { weight_loss: "체중 감량", body_shape: "체형 관리", fitness: "체력 향상", stress_relief: "스트레스 해소", health: "건강 유지" },
  target_areas: { belly: "복부/옆구리", thigh: "허벅지/다리", hip: "엉덩이/힙", arm: "팔뚝", back: "등/허리 라인", full_body: "전신" },
  goal_period: { "2weeks": "2주", "4weeks": "4주", "8weeks": "8주", "12weeks_plus": "12주 이상" },
  activity_level: { sedentary: "주로 앉아서 생활", standing: "서서 일할 때가 많아요", active: "돌아다니며 활동적", home: "주로 집에서 생활" },
  sleep_hours: { under_5: "5시간 미만", "5to6": "5~6시간", "7to8": "7~8시간", over_8: "8시간 이상" },
  water_intake: { rarely: "거의 안 마셔요", "500ml": "500ml 정도", "1L": "1L 정도", "2L_plus": "2L 이상" },
  diet_experience: { none: "전혀 안 해요", sometimes: "가끔 신경 써요", regular: "꾸준히 하고 있어요", strict: "엄격하게 관리 중" },
  meal_regularity: { always_skip: "거의 매일 거름", often_skip: "자주 거르는 편", sometimes_skip: "가끔 거름", regular: "규칙적으로 먹어요" },
  craving_type: { sweets: "디저트/달달한 것", salty_snacks: "야식/짭짤한 것", carbs: "탄수화물 (빵, 면, 밥)", caffeine: "카페인 음료", none: "없어요" },
};

// display_order → 프롬프트 변수명 매핑
const ORDER_TO_VARIABLE: Record<number, { variable: string; category: string }> = {
  1: { variable: "gender", category: "gender" },
  2: { variable: "age_group", category: "age_group" },
  3: { variable: "height", category: "number" },
  4: { variable: "weight", category: "number" },
  5: { variable: "target_weight", category: "number" },
  6: { variable: "body_type", category: "body_type" },
  7: { variable: "exercise_frequency", category: "exercise_frequency" },
  8: { variable: "home_training_experience", category: "home_training_experience" },
  9: { variable: "discomfort_areas", category: "discomfort" },
  10: { variable: "exercise_goal", category: "exercise_goal" },
  11: { variable: "target_areas", category: "target_areas" },
  12: { variable: "goal_period", category: "goal_period" },
  13: { variable: "activity_level", category: "activity_level" },
  14: { variable: "sleep_hours", category: "sleep_hours" },
  15: { variable: "water_intake", category: "water_intake" },
  16: { variable: "diet_experience", category: "diet_experience" },
  17: { variable: "meal_regularity", category: "meal_regularity" },
  18: { variable: "craving_type", category: "craving_type" },
};

function mapAnswersToVariables(
  answers: Record<string, unknown>,
  questions: { id: string; display_order: number; question_type: string }[]
): Record<string, string> {
  const variables: Record<string, string> = {};

  for (const q of questions) {
    const mapping = ORDER_TO_VARIABLE[q.display_order];
    if (!mapping) continue;

    const answer = answers[q.id];
    if (answer === undefined || answer === null) continue;

    if (q.question_type === "number_input") {
      variables[mapping.variable] = String(answer);
    } else if (Array.isArray(answer)) {
      const labels = answer.map(
        (v) => VALUE_LABELS[mapping.category]?.[v as string] || String(v)
      );
      variables[mapping.variable] = labels.join(", ");
    } else {
      variables[mapping.variable] =
        VALUE_LABELS[mapping.category]?.[answer as string] || String(answer);
    }
  }

  return variables;
}

function injectVariables(prompt: string, variables: Record<string, string>): string {
  let result = prompt;
  for (const [key, value] of Object.entries(variables)) {
    result = result.replace(new RegExp(`\\{\\{${key}\\}\\}`, "g"), value);
  }
  return result;
}

function extractJSON(text: string): string {
  // Try to find JSON between ```json and ```
  const jsonMatch = text.match(/```json\s*([\s\S]*?)\s*```/);
  if (jsonMatch) return jsonMatch[1].trim();

  // Try to find JSON between { and }
  const braceMatch = text.match(/\{[\s\S]*\}/);
  if (braceMatch) return braceMatch[0];

  return text;
}

export async function POST(request: NextRequest) {
  try {
    const { responseId, answers } = await request.json();

    if (!responseId || !answers) {
      return NextResponse.json(
        { error: "responseId와 answers가 필요합니다." },
        { status: 400 }
      );
    }

    const supabase = await createClient();
    const adminClient = createAdminClient();

    // 1. Load active system prompts (requires service_role due to RLS)
    const { data: prompts } = await adminClient
      .from("system_prompts")
      .select("name, prompt_text")
      .eq("is_active", true)
      .in("name", ["diet_recommendation", "exercise_recommendation"]);

    if (!prompts || prompts.length < 2) {
      return NextResponse.json(
        { error: "시스템 프롬프트를 찾을 수 없습니다." },
        { status: 500 }
      );
    }

    // 2. Load questions for variable mapping
    const { data: questions } = await supabase
      .from("survey_questions")
      .select("id, display_order, question_type")
      .eq("is_active", true)
      .order("display_order");

    if (!questions) {
      return NextResponse.json(
        { error: "설문 질문을 찾을 수 없습니다." },
        { status: 500 }
      );
    }

    // 3. Map answers to prompt variables
    const variables = mapAnswersToVariables(answers, questions);

    // 4. Build prompts
    const dietPrompt = prompts.find((p) => p.name === "diet_recommendation");
    const exercisePrompt = prompts.find((p) => p.name === "exercise_recommendation");

    if (!dietPrompt || !exercisePrompt) {
      return NextResponse.json(
        { error: "프롬프트 설정이 누락되었습니다." },
        { status: 500 }
      );
    }

    const dietSystem = injectVariables(dietPrompt.prompt_text, variables);
    const exerciseSystem = injectVariables(exercisePrompt.prompt_text, variables);

    // 5. Call AI in parallel
    const [dietResult, exerciseResult] = await Promise.all([
      callAIWithRetry([
        { role: "system", content: dietSystem },
        { role: "user", content: "위 사용자 정보를 기반으로 맞춤 식단을 추천해 주세요. 반드시 지정된 JSON 형식으로만 응답하세요." },
      ]),
      callAIWithRetry([
        { role: "system", content: exerciseSystem },
        { role: "user", content: "위 사용자 정보를 기반으로 맞춤 운동 루틴을 추천해 주세요. 반드시 지정된 JSON 형식으로만 응답하세요." },
      ]),
    ]);

    // 6. Parse JSON results
    const dietContent = JSON.parse(extractJSON(dietResult.content));
    const exerciseContent = JSON.parse(extractJSON(exerciseResult.content));

    // 7. Calculate profile summary
    const height = parseFloat(variables.height || "0");
    const weight = parseFloat(variables.weight || "0");
    const heightM = height / 100;
    const bmi = heightM > 0 ? Math.round((weight / (heightM * heightM)) * 10) / 10 : 0;

    const profileSummary = {
      bmi,
      bmi_status: bmi < 18.5 ? "저체중" : bmi < 25 ? "정상" : bmi < 30 ? "과체중" : "비만",
      daily_calories: dietContent.daily_calories,
      body_type_comment: getBodyTypeComment(variables),
    };

    const combinedContent = {
      diet: dietContent,
      exercise: exerciseContent,
      profile_summary: profileSummary,
    };

    // 8. Save to database
    const totalTokens = dietResult.tokensUsed + exerciseResult.tokensUsed;

    const { data: { user } } = await supabase.auth.getUser();

    const { data: recommendation, error: saveError } = await supabase
      .from("ai_recommendations")
      .insert({
        user_id: user?.id ?? null,
        response_id: responseId,
        recommendation_type: "combined",
        content: combinedContent,
        raw_ai_response: {
          diet_raw: dietResult.content,
          exercise_raw: exerciseResult.content,
        },
        model_used: dietResult.model,
        tokens_used: totalTokens,
      })
      .select("id")
      .single();

    if (saveError) {
      console.error("Recommendation save error:", saveError);
    }

    // 9. Log analytics
    await supabase.from("analytics_events").insert({
      event_type: "recommendation_generated",
      user_id: user?.id ?? null,
      metadata: {
        recommendation_id: recommendation?.id,
        model: dietResult.model,
        tokens_used: totalTokens,
      },
    });

    return NextResponse.json({
      recommendationId: recommendation?.id,
      content: combinedContent,
    });
  } catch (error) {
    console.error("AI recommend error:", error);
    return NextResponse.json(
      { error: "AI 추천 생성에 실패했습니다. 잠시 후 다시 시도해 주세요." },
      { status: 500 }
    );
  }
}

async function callAIWithRetry(
  messages: AIMessage[],
  maxRetries = 2
): Promise<{ content: string; tokensUsed: number; model: string }> {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const result = await callAI(messages, "standard");
      // Validate JSON
      JSON.parse(extractJSON(result.content));
      return result;
    } catch (err) {
      if (attempt === maxRetries) {
        throw err;
      }
      // Retry hint
      messages = [
        ...messages,
        {
          role: "user",
          content:
            "이전 응답의 JSON 형식이 올바르지 않았습니다. 반드시 유효한 JSON으로만 응답해 주세요. 마크다운이나 설명 텍스트 없이 JSON만 보내주세요.",
        },
      ];
    }
  }
  throw new Error("AI 응답 파싱 실패");
}

function getBodyTypeComment(variables: Record<string, string>): string {
  const goal = variables.exercise_goal || "";
  const bodyType = variables.body_type || "";

  if (goal.includes("감량")) {
    return `현재 ${bodyType} 체형이시지만, 꾸준한 관리로 충분히 변화할 수 있어요!`;
  }
  if (goal.includes("체형")) {
    return `${bodyType} 체형에서 더 탄탄한 몸을 만들어 볼게요!`;
  }
  return `${bodyType} 체형에 맞는 균형 잡힌 플랜을 준비했어요!`;
}
