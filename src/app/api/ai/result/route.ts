import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");

  if (!id) {
    return NextResponse.json(
      { error: "추천 ID가 필요합니다." },
      { status: 400 }
    );
  }

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("ai_recommendations")
    .select("id, content, model_used, created_at")
    .eq("id", id)
    .single();

  if (error || !data) {
    return NextResponse.json(
      { error: "결과를 찾을 수 없습니다." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    recommendationId: data.id,
    content: data.content,
    model: data.model_used,
    createdAt: data.created_at,
  });
}
