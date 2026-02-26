import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const { sessionId, answers } = await request.json();

    if (!sessionId || !answers || typeof answers !== "object") {
      return NextResponse.json(
        { error: "sessionId와 answers가 필요합니다." },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    // Get current user (optional - anonymous allowed)
    const {
      data: { user },
    } = await supabase.auth.getUser();

    // 1. Create survey response
    const { data: response, error: responseError } = await supabase
      .from("survey_responses")
      .insert({
        user_id: user?.id ?? null,
        session_id: sessionId,
        completed_at: new Date().toISOString(),
      })
      .select("id")
      .single();

    if (responseError) {
      console.error("Survey response insert error:", responseError);
      return NextResponse.json(
        { error: "설문 응답 저장에 실패했습니다." },
        { status: 500 }
      );
    }

    // 2. Save individual answers
    const answerRows = Object.entries(answers).map(
      ([questionId, answer]) => ({
        response_id: response.id,
        question_id: questionId,
        answer: answer as Record<string, unknown>,
      })
    );

    const { error: answersError } = await supabase
      .from("survey_answers")
      .insert(answerRows);

    if (answersError) {
      console.error("Survey answers insert error:", answersError);
      return NextResponse.json(
        { error: "설문 답변 저장에 실패했습니다." },
        { status: 500 }
      );
    }

    // 3. Log analytics event
    await supabase.from("analytics_events").insert({
      event_type: "survey_complete",
      user_id: user?.id ?? null,
      session_id: sessionId,
      metadata: {
        response_id: response.id,
        question_count: Object.keys(answers).length,
      },
    });

    return NextResponse.json({
      responseId: response.id,
      message: "설문이 성공적으로 저장되었습니다.",
    });
  } catch (error) {
    console.error("Survey API error:", error);
    return NextResponse.json(
      { error: "서버 에러가 발생했습니다." },
      { status: 500 }
    );
  }
}
