"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { TextStreamChatTransport } from "ai";
import { toast } from "sonner";
import { MessageSquare } from "lucide-react";
import { ChatMessage } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { TypingIndicator } from "./TypingIndicator";
import { ChatErrorBanner } from "./ChatErrorBanner";
import { useChatInput } from "@/hooks/useChatInput";
import { chatApi } from "@/lib/api";
import { useAuthStore } from "@/lib/store";
import type { TokenUsageMetadata } from "@/types";

const CHAT_UPDATE_INTERVAL_MS = 50;
const FOLLOW_SCROLL_THRESHOLD_PX = 64;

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
  const scrollRef = useRef<HTMLDivElement>(null);
  const followScroll = useRef(true);
  const [tokenUsage, setTokenUsage] = useState<TokenUsageMetadata | null>(null);
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [isHistoryLoading, setIsHistoryLoading] = useState(true);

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

    /**
     * Transport Layer:
     * In AI SDK v5, DefaultChatTransport abstracts the HTTP request.
     * We use it here to dynamically inject the latest Bearer token
     * and tenant metadata without polluting the main hook state.
     */
    transport: new TextStreamChatTransport({
      api: chatApi.streamUrl(),
      headers: () => ({
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      }),
      body: () => ({
        conversationId,
      }),
      // Custom fetch interceptor for error handling before the stream starts
      fetch: async (url, init) => {
        const res = await fetch(url, init);
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          // Specialized 402 handling: if the backend reports payment required, we disable input
          if (res.status === 402) setQuotaExceeded(true);
          throw new Error(body.error || `HTTP ${res.status}`);
        }
        return res;
      },
    }),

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

  useEffect(() => {
    followScroll.current = true;
  }, [conversationId]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const el = scrollRef.current;
      if (el && followScroll.current) el.scrollTo({ top: el.scrollHeight, behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [conversationId, messages, isLoading, isHistoryLoading]);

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

  const isEmpty = messages.length === 0;

  return (
    <div className="flex flex-col h-full">
      {/* ── Messages area ───────────────────────────────────────────────── */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto py-4"
        onScroll={(event) => {
          const el = event.currentTarget;
          followScroll.current = el.scrollHeight - el.scrollTop - el.clientHeight <= FOLLOW_SCROLL_THRESHOLD_PX;
        }}
      >
        {isHistoryLoading ? (
          <div className="flex items-center justify-center h-full min-h-[40vh] text-sm text-muted-foreground">
            Loading conversation...
          </div>
        ) : isEmpty ? (
          <EmptyState
            onSuggestion={(text) => {
              clearError();
              sendMessage({ text });
            }}
          />
        ) : (
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            {messages.map((msg, i) => (
              <ChatMessage
                key={msg.id}
                message={msg}
                isLast={i === messages.length - 1}
                isStreaming={isStreaming && i === messages.length - 1}
                tokenUsage={i === messages.length - 1 ? tokenUsage : null}
                onRegenerate={
                  msg.role === "assistant" ? handleRegenerate : undefined
                }
              />
            ))}

            {/* Typing indicator: request in-flight but no token yet */}
            {isSubmitted && <TypingIndicator />}
          </div>
        )}
      </div>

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

// ─── Empty state with suggestions ────────────────────────────────────────────

function EmptyState({ onSuggestion }: { onSuggestion: (text: string) => void }) {
  const suggestions = [
    "Summarize the key benefits of microservices architecture",
    "Write a TypeScript function to debounce API calls",
    "Explain the difference between SSE and WebSockets",
    "Help me design a Redis caching strategy for a NestJS app",
  ];

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <span className="mb-4 rounded-full border border-border bg-background/80 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
        Start here
      </span>
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-[1.4rem] bg-primary/10">
        <MessageSquare className="h-7 w-7 text-primary" />
      </div>
      <h2 className="mb-2 text-2xl font-semibold">How can I help you?</h2>
      <p className="mb-8 max-w-lg text-sm leading-7 text-muted-foreground sm:text-base">
        Start with a prompt or choose one of these suggestions to see the
        streaming workflow in action.
      </p>
      <div className="grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => onSuggestion(s)}
            className="surface-muted p-4 text-left text-sm leading-6 text-muted-foreground transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-accent/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
