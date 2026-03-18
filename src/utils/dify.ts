export interface DifyFile {
  id: string;
  name: string;
  size: number;
  mime_type: string;
  url?: string;
}

export interface DifyChatRequest {
  query: string;
  inputs?: Record<string, any>;
  user: string;
  conversation_id?: string;
  files?: DifyFile[];
  api_key_id?: number;
}

export interface DifyStreamOptions {
  endpoint?: string;
  route?: string;
  token?: string | null;
}

export interface DifyStreamResult {
  text: string;
  conversationId: string;
}

export interface DifyWorkflowRequest {
  inputs: Record<string, any>;
  workflow_id?: string | null;
  timeout?: number;
  api_key_id?: number;
}

export interface DifyWorkflowBlockingResponse {
  result: string;
  workflow_run_id: string;
  task_id: string;
  data: Record<string, any>;
  status: string;
}

export interface DifyConversationMessage {
  query?: string;
  answer?: string;
  content?: string;
  message?: string;
  output?: string;
  result?: string;
  inputs?: Record<string, any>;
  [key: string]: any;
}

export interface DifyConversationMessagesResponse {
  data?: DifyConversationMessage[];
  [key: string]: any;
}

const envUrl = import.meta.env.VITE_API_BASE_URL;
const DIFy_API_BASE = envUrl !== undefined ? (envUrl ? `${envUrl}/api` : '/api') : 'http://localhost:8000/api';

const buildEndpoint = (options: DifyStreamOptions, route: string) => {
  if (options.endpoint) return options.endpoint;
  return `${DIFy_API_BASE}${route}`;
};

export async function requestDifyChatStream(
  requestData: DifyChatRequest,
  options: DifyStreamOptions,
  onUpdate?: (text: string) => void
): Promise<DifyStreamResult> {
  const response = await fetch(buildEndpoint(options, options.route ?? "/dify/chat"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "text/event-stream",
      ...(options.token ? { Authorization: "Bearer " + options.token } : {}),
    },
    body: JSON.stringify(requestData),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`HTTP error! status: ${response.status}, ${errorText}`);
  }

  const contentType = response.headers.get("content-type") || "";
  if (!response.body || contentType.includes("application/json")) {
    const data = await response.json();
    const text = data?.answer || data?.result || "";
    const conversationId = data?.conversation_id || requestData.conversation_id || "";
    if (onUpdate) onUpdate(text);
    return {
      text,
      conversationId,
    };
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder("utf-8");
  let buffer = "";
  let currentEvent = "";
  let fullText = "";
  let conversationId = requestData.conversation_id || "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() || "";

    for (const line of lines) {
      if (line.startsWith("event: ")) {
        currentEvent = line.slice(7).trim();
        continue;
      }
      if (!line.startsWith("data: ")) continue;

      const dataStr = line.slice(6).trim();
      if (!dataStr || dataStr === "[DONE]") continue;

      try {
        const data = JSON.parse(dataStr);
        if (currentEvent === "message") {
          fullText += data.content || "";
          if (onUpdate) onUpdate(fullText);
        } else if (currentEvent === "message_end" || currentEvent === "done") {
          conversationId = data.conversation_id || conversationId;
        }
      } catch (error) {
        console.error("解析 SSE 数据失败:", error);
      }
    }
  }

  if (buffer.trim()) {
    const lines = buffer.split("\n");
    for (const line of lines) {
      if (!line.startsWith("data: ")) continue;
      const dataStr = line.slice(6).trim();
      if (!dataStr || dataStr === "[DONE]") continue;
      try {
        const data = JSON.parse(dataStr);
        if (currentEvent === "message") {
          fullText += data.content || "";
        } else if (currentEvent === "message_end" || currentEvent === "done") {
          conversationId = data.conversation_id || conversationId;
        }
      } catch (error) {
        console.error("解析 SSE 数据失败:", error);
      }
    }
  }

  if (onUpdate) onUpdate(fullText);

  return {
    text: fullText,
    conversationId,
  };
}

export async function requestDifyWorkflowBlocking(
  requestData: DifyWorkflowRequest,
  options: DifyStreamOptions
): Promise<DifyWorkflowBlockingResponse> {
  const response = await fetch(buildEndpoint(options, "/dify/workflow/blocking"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(options.token ? { Authorization: "Bearer " + options.token } : {}),
    },
    body: JSON.stringify(requestData),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`HTTP error! status: ${response.status}, ${errorText}`);
  }

  return response.json();
}

export async function fetchDifyConversationMessages(
  conversationId: string,
  options: DifyStreamOptions,
  limit = 100
): Promise<DifyConversationMessagesResponse> {
  const endpoint = options.endpoint ?? DIFy_API_BASE;
  const response = await fetch(
    `${endpoint}/dify/conversations/${conversationId}/messages?limit=${limit}&offset=0`,
    {
      method: "GET",
      headers: {
        ...(options.token ? { Authorization: "Bearer " + options.token } : {}),
      },
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`HTTP error! status: ${response.status}, ${errorText}`);
  }

  return response.json();
}

export function buildConversationTranscript(messages: DifyConversationMessage[]): string {
  const lines: string[] = [];
  messages.forEach((item) => {
    const userText =
      item.query ||
      item.message ||
      item.content ||
      item.inputs?.query ||
      "";
    const aiText = item.answer || item.output || item.result || "";
    if (userText) lines.push(`用户: ${userText}`);
    if (aiText) lines.push(`AI: ${aiText}`);
  });
  return lines.join("\n");
}

export async function sendInterviewEvaluationWorkflow(
  conversationId: string,
  options: DifyStreamOptions,
  workflowId?: string,
  apiKeyId?: number
): Promise<{ text: string; transcript: string }> {
  const conversationResponse = await fetchDifyConversationMessages(conversationId, options, 200);
  const messages = Array.isArray(conversationResponse?.data)
    ? conversationResponse.data
    : Array.isArray(conversationResponse)
      ? conversationResponse
      : [];
  const transcript = buildConversationTranscript(messages);
  const workflowResponse = await requestDifyWorkflowBlocking(
    {
      inputs: { all_analysis: transcript },
      workflow_id: workflowId || null,
      timeout: 300,
      api_key_id: apiKeyId,
    },
    options
  );

  let text = "";
  if (typeof workflowResponse.result === "string" && workflowResponse.result) {
    text = workflowResponse.result;
  } else if (workflowResponse.data?.outputs) {
    const outputs = workflowResponse.data.outputs;
    if (typeof outputs === "string") {
      text = outputs;
    } else if (outputs && typeof outputs === "object") {
      const firstString = Object.values(outputs).find((value) => typeof value === "string");
      text = (firstString as string) || JSON.stringify(outputs);
    }
  }

  return { text, transcript };
}
