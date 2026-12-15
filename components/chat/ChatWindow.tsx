"use client";

import { useEffect, useCallback, useMemo, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { toast } from "sonner";
import { ChatInput } from "./ChatInput";
import { ChatMessageList } from "./ChatMessageList";
import { ChatErrorBanner } from "./ChatErrorBanner";
import { useChatInput } from "@/hooks/useChatInput";
import { chatApi } from "@/lib/api";
import { createChatTransport } from "@/lib/chat-transport";
import { useAuthStore } from "@/lib/store";
import type { TokenUsageMetadata } from "@/types";

const CHAT_UPDATE_INTERVAL_MS = 50;

interface ChatWindowProps {
  conversationId: string;
  initialTitle?: string;
  onTitleChange?: (title: string) => void;
}

/**
 * ChatWindow Component
 * 
 * The primary interface for real-time conversation. It leverages AI SDK v5 
 * to handle streaming, state management, and error recovery.
 * 
 * Key Logic:
 * 1. AI SDK v5 Transport: Custom fetch logic to handle token injection and specialized 402 errors.
 * 2. Input Control: Decoupled input state managed via useChatInput.
 * 3. Auto-scroll: Monitors message length to keep the viewport at the bottom.
 * 4. Title Generation: Triggers a title update on the first user message.
 * 
 * Props:
 * @param {string} conversationId - Unique identifier for the current chat session.
 * @param {string} initialTitle - The existing title of the conversation, if any.
 * @param {(title: string) => void} onTitleChange - Callback to update the conversation title in the parent/sidebar.
 */
export function ChatWindow({
  conversationId,
  initialTitle,
  onTitleChange,
}: ChatWindowProps) {
  void initialTitle;
  const { token } = useAuthStore();
  const [tokenUsage, setTokenUsage] = useState<TokenUsageMetadata | null>(null);
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [isHistoryLoading, setIsHistoryLoading] = useState(true);
  const transport = useMemo(() => createChatTransport(
    chatApi.streamUrl(),
    conversationId,
    () => useAuthStore.getState().token,
    () => setQuotaExceeded(true),
  ), [conversationId]);

  // ─── AI SDK v5 Stream Configuration ────────────────────────────────────────

  const {
    messages,
    status,
    error,
    sendMessage,
    setMessages,
    stop,
    regenerate,
    clearError,
  } = useChat({
    id: conversationId,
    experimental_throttle: CHAT_UPDATE_INTERVAL_MS,

    transport,

    // Captured when the stream finishes successfully
    onFinish() {
      setTokenUsage(null);
    },

    // Global error handler for the stream
    onError(err) {
      // Check for quota-related errors to update local UI state
      if (err.message?.includes("quota") || err.message?.includes("402")) {
        setQuotaExceeded(true);
      }
      toast.error("Stream error", { description: err.message });
    },
  });

  const isStreaming = status === "streaming";
  const isSubmitted = status === "submitted";
  const isLoading = isStreaming || isSubmitted;

  useEffect(() => {
    if (!token) return;

    const loadHistory = async () => {
      setIsHistoryLoading(true);
      try {
        const history = await chatApi.getMessages(conversationId, token, 100);
        setMessages(
          history.map((message) => ({
            id: message.id,
            role: message.role,
            parts: [{ type: "text", text: message.content }],
          })),
        );
      } catch {
        toast.error("Failed to load conversation history");
      } finally {
        setIsHistoryLoading(false);
      }
    };

    loadHistory();
  }, [conversationId, token, setMessages]);

  // ── Controlled input via hook (AI SDK v5 no longer owns input state) ────────
  // We decouple input management to allow for better control over form events and local state
  const { input, handleChange, handleSubmit } =
    useChatInput((text) => {
      clearError();
      sendMessage({ text });
    }, isLoading);

  // Auto-generate conversation title from the first user message if no title exists
  useEffect(() => {
    if (messages.length === 1 && messages[0].role === "user" && onTitleChange) {
      const text = messages[0].parts
        .filter((p) => p.type === "text")
        .map((p) => (p as { type: "text"; text: string }).text)
        .join("")
        .slice(0, 60);
      onTitleChange(text);
    }
  }, [messages, onTitleChange]);

  const handleRegenerate = useCallback(() => {
    clearError();
    regenerate();
  }, [regenerate, clearError]);


  return (
    <div className="flex flex-col h-full">
      {/* ── Messages area ───────────────────────────────────────────────── */}
      <ChatMessageList
        conversationId={conversationId}
        messages={messages}
        isHistoryLoading={isHistoryLoading}
        status={status}
        tokenUsage={tokenUsage}
        onSuggestion={(text) => {
          clearError();
          sendMessage({ text });
        }}
        onRegenerate={handleRegenerate}
      />

      {/* ── Error banner ────────────────────────────────────────────────── */}
      <ChatErrorBanner
        error={error}
        onRetry={handleRegenerate}
        onDismiss={clearError}
      />

      {/* ── Input ───────────────────────────────────────────────────────── */}
      <div className="mx-auto w-full max-w-3xl px-4 pb-4 sm:px-6">
        <ChatInput
          input={input}
          isLoading={isLoading}
          isDisabled={quotaExceeded}
          disabledReason={
            quotaExceeded
              ? "Token quota exceeded. Upgrade your plan to continue chatting."
              : undefined
          }
          onInputChange={handleChange}
          onSubmit={handleSubmit}
          onStop={stop}
        />
      </div>
    </div>
  );
}
