import { TextStreamChatTransport } from "ai";

export function createChatTransport(
  api: string,
  conversationId: string,
  getToken: () => string | null,
  onQuotaExceeded: () => void,
) {
  return new TextStreamChatTransport({
    api,
    headers: (): Record<string, string> => {
      const token = getToken();
      return token ? { Authorization: "Bearer " + token } : {};
    },
    body: () => ({ conversationId }),
    async fetch(url, init) {
      const response = await fetch(url, init);
      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        if (response.status === 402) onQuotaExceeded();
        throw new Error(body.error || "HTTP " + response.status);
      }
      return response;
    },
  });
}
