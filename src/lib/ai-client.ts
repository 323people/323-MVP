const AI_PRIMARY_MODEL = process.env.AI_PRIMARY_MODEL || "gemini-2.0-flash";
const AI_QUALITY_MODEL = process.env.AI_QUALITY_MODEL || "claude-opus-4-6";

// Fallback models when primary hits quota limits (429)
const GEMINI_FALLBACK_MODELS = [
  "gemini-2.5-flash",
  "gemini-2.5-flash-lite",
  "gemini-2.0-flash-lite",
  "gemini-2.0-flash",
  "gemini-2.5-pro",
];

type AIProvider = "gemini" | "claude";

function getProvider(model: string): AIProvider {
  if (model.startsWith("gemini")) return "gemini";
  return "claude";
}

export interface AIMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface AIResponse {
  content: string;
  tokensUsed: number;
  model: string;
}

class QuotaExceededError extends Error {
  constructor(model: string) {
    super(`Quota exceeded for ${model}`);
    this.name = "QuotaExceededError";
  }
}

async function callGemini(
  messages: AIMessage[],
  model: string
): Promise<AIResponse> {
  const apiKey = process.env.GOOGLE_AI_API_KEY;
  if (!apiKey) throw new Error("GOOGLE_AI_API_KEY is not set");

  const systemMessage = messages.find((m) => m.role === "system");
  const chatMessages = messages.filter((m) => m.role !== "system");

  const contents = chatMessages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const body: Record<string, unknown> = { contents };
  if (systemMessage) {
    body.systemInstruction = { parts: [{ text: systemMessage.content }] };
  }
  body.generationConfig = {
    temperature: 0.7,
    maxOutputTokens: 16384,
    responseMimeType: "application/json",
  };

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }
  );

  if (!res.ok) {
    const error = await res.text();
    if (res.status === 429) {
      throw new QuotaExceededError(model);
    }
    throw new Error(`Gemini API error: ${res.status} ${error}`);
  }

  const data = await res.json();
  const text =
    data.candidates?.[0]?.content?.parts?.[0]?.text || "";
  const tokensUsed =
    (data.usageMetadata?.promptTokenCount || 0) +
    (data.usageMetadata?.candidatesTokenCount || 0);

  return { content: text, tokensUsed, model };
}

async function callGeminiWithFallback(
  messages: AIMessage[],
  primaryModel: string
): Promise<AIResponse> {
  // Try primary model first
  try {
    return await callGemini(messages, primaryModel);
  } catch (err) {
    if (!(err instanceof QuotaExceededError)) throw err;
    console.log(`Quota exceeded for ${primaryModel}, trying fallbacks...`);
  }

  // Try fallback models (skip primary)
  for (const fallback of GEMINI_FALLBACK_MODELS) {
    if (fallback === primaryModel) continue;
    try {
      console.log(`Trying fallback model: ${fallback}`);
      return await callGemini(messages, fallback);
    } catch (err) {
      if (!(err instanceof QuotaExceededError)) throw err;
      console.log(`Quota exceeded for ${fallback} too, trying next...`);
    }
  }

  throw new Error("All Gemini models quota exceeded. Please try again later.");
}

async function callClaude(
  messages: AIMessage[],
  model: string
): Promise<AIResponse> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error("ANTHROPIC_API_KEY is not set");

  const systemMessage = messages.find((m) => m.role === "system");
  const chatMessages = messages
    .filter((m) => m.role !== "system")
    .map((m) => ({ role: m.role, content: m.content }));

  const body: Record<string, unknown> = {
    model,
    max_tokens: 4096,
    messages: chatMessages,
  };
  if (systemMessage) {
    body.system = systemMessage.content;
  }

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(`Claude API error: ${res.status} ${error}`);
  }

  const data = await res.json();
  const text =
    data.content?.[0]?.type === "text" ? data.content[0].text : "";
  const tokensUsed =
    (data.usage?.input_tokens || 0) + (data.usage?.output_tokens || 0);

  return { content: text, tokensUsed, model };
}

export async function callAI(
  messages: AIMessage[],
  quality: "standard" | "high" = "standard"
): Promise<AIResponse> {
  const model = quality === "high" ? AI_QUALITY_MODEL : AI_PRIMARY_MODEL;
  const provider = getProvider(model);

  if (provider === "gemini") {
    return callGeminiWithFallback(messages, model);
  }
  return callClaude(messages, model);
}

export async function callAIStreaming(
  messages: AIMessage[],
  quality: "standard" | "high" = "standard"
): Promise<ReadableStream<Uint8Array>> {
  const model = quality === "high" ? AI_QUALITY_MODEL : AI_PRIMARY_MODEL;
  const provider = getProvider(model);

  if (provider === "claude") {
    return streamClaude(messages, model);
  }
  return streamGeminiWithFallback(messages, model);
}

async function streamGeminiWithFallback(
  messages: AIMessage[],
  primaryModel: string
): Promise<ReadableStream<Uint8Array>> {
  try {
    return await streamGemini(messages, primaryModel);
  } catch (err) {
    if (!(err instanceof QuotaExceededError)) throw err;
    console.log(`Streaming quota exceeded for ${primaryModel}, trying fallbacks...`);
  }

  for (const fallback of GEMINI_FALLBACK_MODELS) {
    if (fallback === primaryModel) continue;
    try {
      console.log(`Trying streaming fallback: ${fallback}`);
      return await streamGemini(messages, fallback);
    } catch (err) {
      if (!(err instanceof QuotaExceededError)) throw err;
      console.log(`Streaming quota exceeded for ${fallback} too, trying next...`);
    }
  }

  throw new Error("All Gemini models quota exceeded. Please try again later.");
}

async function streamClaude(
  messages: AIMessage[],
  model: string
): Promise<ReadableStream<Uint8Array>> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error("ANTHROPIC_API_KEY is not set");

  const systemMessage = messages.find((m) => m.role === "system");
  const chatMessages = messages
    .filter((m) => m.role !== "system")
    .map((m) => ({ role: m.role, content: m.content }));

  const body: Record<string, unknown> = {
    model,
    max_tokens: 4096,
    messages: chatMessages,
    stream: true,
  };
  if (systemMessage) {
    body.system = systemMessage.content;
  }

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(`Claude streaming error: ${res.status} ${error}`);
  }

  const reader = res.body!.getReader();
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  return new ReadableStream({
    async pull(controller) {
      const { done, value } = await reader.read();
      if (done) {
        controller.close();
        return;
      }

      const chunk = decoder.decode(value, { stream: true });
      const lines = chunk.split("\n");

      for (const line of lines) {
        if (line.startsWith("data: ")) {
          const data = line.slice(6);
          if (data === "[DONE]") continue;
          try {
            const parsed = JSON.parse(data);
            if (
              parsed.type === "content_block_delta" &&
              parsed.delta?.text
            ) {
              controller.enqueue(encoder.encode(parsed.delta.text));
            }
          } catch {
            // skip non-JSON lines
          }
        }
      }
    },
  });
}

async function streamGemini(
  messages: AIMessage[],
  model: string
): Promise<ReadableStream<Uint8Array>> {
  const apiKey = process.env.GOOGLE_AI_API_KEY;
  if (!apiKey) throw new Error("GOOGLE_AI_API_KEY is not set");

  const systemMessage = messages.find((m) => m.role === "system");
  const chatMessages = messages.filter((m) => m.role !== "system");

  const contents = chatMessages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const body: Record<string, unknown> = { contents };
  if (systemMessage) {
    body.systemInstruction = { parts: [{ text: systemMessage.content }] };
  }
  body.generationConfig = {
    temperature: 0.7,
    maxOutputTokens: 16384,
  };

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse&key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }
  );

  if (!res.ok) {
    const error = await res.text();
    if (res.status === 429) {
      throw new QuotaExceededError(model);
    }
    throw new Error(`Gemini streaming error: ${res.status} ${error}`);
  }

  const reader = res.body!.getReader();
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  return new ReadableStream({
    async pull(controller) {
      const { done, value } = await reader.read();
      if (done) {
        controller.close();
        return;
      }

      const chunk = decoder.decode(value, { stream: true });
      const lines = chunk.split("\n");

      for (const line of lines) {
        if (line.startsWith("data: ")) {
          try {
            const parsed = JSON.parse(line.slice(6));
            const text =
              parsed.candidates?.[0]?.content?.parts?.[0]?.text;
            if (text) {
              controller.enqueue(encoder.encode(text));
            }
          } catch {
            // skip
          }
        }
      }
    },
  });
}
