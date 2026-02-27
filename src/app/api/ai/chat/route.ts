import { NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { callAIStreaming, type AIMessage } from "@/lib/ai-client";

export async function POST(request: NextRequest) {
  try {
    const { chatSessionId, message, sessionId } = await request.json();

    if (!message) {
      return new Response(JSON.stringify({ error: "메시지가 필요합니다." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // 1. Get or create chat session
    let chatSession;
    if (chatSessionId) {
      const { data } = await supabase
        .from("chat_sessions")
        .select("*")
        .eq("id", chatSessionId)
        .single();
      chatSession = data;
    }

    if (!chatSession) {
      const { data: newSession } = await supabase
        .from("chat_sessions")
        .insert({
          user_id: user?.id ?? null,
          session_id: sessionId,
          status: "active",
        })
        .select()
        .single();
      chatSession = newSession;
    }

    if (!chatSession) {
      return new Response(
        JSON.stringify({ error: "채팅 세션을 생성할 수 없습니다." }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    // 2. Save user message
    await supabase.from("chat_messages").insert({
      chat_session_id: chatSession.id,
      role: "user",
      content: message,
    });

    // 3. Load chat history
    const { data: history } = await supabase
      .from("chat_messages")
      .select("role, content")
      .eq("chat_session_id", chatSession.id)
      .order("created_at", { ascending: true })
      .limit(20);

    // 4. Load system prompt (requires service_role due to RLS)
    const adminClient = createAdminClient();
    const { data: promptData } = await adminClient
      .from("system_prompts")
      .select("prompt_text")
      .eq("name", "chat_assistant")
      .eq("is_active", true)
      .single();

    // 5. Load recommendation context if available
    let surveyContext = "";
    if (chatSession.recommendation_id) {
      const { data: rec } = await supabase
        .from("ai_recommendations")
        .select("content")
        .eq("id", chatSession.recommendation_id)
        .single();

      if (rec?.content) {
        const content = rec.content as Record<string, unknown>;
        surveyContext = JSON.stringify(content, null, 2);
      }
    }

    // 6. Build messages
    let systemPrompt = promptData?.prompt_text || "당신은 323 AI 건강 코치입니다. 친근하고 전문적으로 대화하세요.";
    systemPrompt = systemPrompt
      .replace("{{survey_summary}}", surveyContext || "설문 데이터 없음")
      .replace("{{diet_recommendation}}", "")
      .replace("{{exercise_recommendation}}", "")
      .replace("{{chat_history}}", "");

    const messages: AIMessage[] = [
      { role: "system", content: systemPrompt },
      ...(history || []).map((m) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
    ];

    // 7. Stream response
    const stream = await callAIStreaming(messages, "standard");

    // Collect full response for saving
    const [saveStream, responseStream] = stream.tee();

    // Save assistant message in background
    collectAndSave(saveStream, supabase, chatSession.id);

    return new Response(responseStream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
        "X-Chat-Session-Id": chatSession.id,
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return new Response(
      JSON.stringify({ error: "채팅 응답 생성에 실패했습니다." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

async function collectAndSave(
  stream: ReadableStream<Uint8Array>,
  supabase: Awaited<ReturnType<typeof createClient>>,
  chatSessionId: string
) {
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let fullText = "";

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      fullText += decoder.decode(value, { stream: true });
    }

    if (fullText.trim()) {
      await supabase.from("chat_messages").insert({
        chat_session_id: chatSessionId,
        role: "assistant",
        content: fullText,
      });
    }
  } catch (err) {
    console.error("Failed to save assistant message:", err);
  }
}
