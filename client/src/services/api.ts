const API_URL = 'http://localhost:3001/api/agent/chat';

export interface ChatResponse {
  userId: string;
  threadId: string;
  response: string;
}

export async function sendMessage(
  message: string,
  userId: string,
  threadId?: string,
): Promise<ChatResponse> {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, userId, threadId }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({})) as { error?: string };
    throw new Error(err.error ?? `Server error: ${res.status}`);
  }

  return res.json() as Promise<ChatResponse>;
}
