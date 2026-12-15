import { useEffect, useRef } from "react";
import type { ChatStatus, UIMessage } from "ai";
import { MessageSquare } from "lucide-react";
import type { TokenUsageMetadata } from "@/types";
import { ChatMessage } from "./ChatMessage";
import { TypingIndicator } from "./TypingIndicator";

const FOLLOW_SCROLL_THRESHOLD_PX = 64;

interface ChatMessageListProps {
  conversationId: string;
  messages: UIMessage[];
  isHistoryLoading: boolean;
  status: ChatStatus;
  tokenUsage: TokenUsageMetadata | null;
  onSuggestion: (text: string) => void;
  onRegenerate: () => void;
}

export function ChatMessageList({
  conversationId,
  messages,
  isHistoryLoading,
  status,
  tokenUsage,
  onSuggestion,
  onRegenerate,
}: ChatMessageListProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const followScroll = useRef(true);
  const isStreaming = status === "streaming";
  const isSubmitted = status === "submitted";
  const isLoading = isStreaming || isSubmitted;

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

  return (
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
      ) : messages.length === 0 ? (
        <EmptyState onSuggestion={onSuggestion} />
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
                msg.role === "assistant" ? onRegenerate : undefined
              }
            />
          ))}
          {/* Typing indicator: request in-flight but no token yet */}
          {isSubmitted && <TypingIndicator />}
        </div>
      )}
    </div>
  );
}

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
