import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();

  const [surveys, chats, users, tokens] = await Promise.all([
    supabase.from("survey_responses").select("id", { count: "exact", head: true }),
    supabase.from("chat_sessions").select("id", { count: "exact", head: true }),
    supabase.from("profiles").select("id", { count: "exact", head: true }),
    supabase.from("ai_recommendations").select("tokens_used"),
  ]);

  const totalTokens = (tokens.data || []).reduce(
    (sum, r) => sum + (r.tokens_used || 0),
    0
  );

  return NextResponse.json({
    totalSurveys: surveys.count || 0,
    totalChats: chats.count || 0,
    totalUsers: users.count || 0,
    totalTokens,
  });
}
