"use client";

import type { FormEvent, KeyboardEvent } from "react";
import { Send, Square } from "lucide-react";
import { cn } from "@/lib/utils";
import { MessageField } from "./MessageField";

interface ChatInputProps {
  input: string;
  isLoading: boolean;
  isDisabled?: boolean;
  disabledReason?: string;
  onInputChange: (value: string) => void;
  onSubmit: (e: FormEvent) => void;
  onStop: () => void;
}

export function ChatInput({
  input,
  isLoading,
  isDisabled,
  disabledReason,
  onInputChange,
  onSubmit,
  onStop,
}: ChatInputProps) {
  const canSend = !isDisabled && input.trim().length > 0;

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      if (!isLoading && canSend) {
        e.currentTarget.form?.requestSubmit();
      }
    }
  };

  return (
    <div className="border-t border-border bg-background/80 backdrop-blur-sm p-4">
      {disabledReason && (
        <div className="mb-2 px-3 py-1.5 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs">
          {disabledReason}
        </div>
      )}

      <form onSubmit={onSubmit} className="relative">
        <MessageField
          value={input}
          disabled={isDisabled}
          onChange={onInputChange}
          onKeyDown={handleKeyDown}
          action={isLoading ? (
            <button
              type="button"
              onClick={onStop}
              className="p-2 rounded-xl bg-destructive/10 hover:bg-destructive/20 text-destructive transition-colors mb-0.5 shrink-0"
              title="Stop generation"
              aria-label="Stop generation"
            >
              <Square className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={!canSend}
              className={cn(
                "p-2 rounded-xl transition-all mb-0.5 shrink-0",
                canSend
                  ? "bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm"
                  : "bg-muted text-muted-foreground cursor-not-allowed",
              )}
              title="Send (Enter)"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          )}
        />
      </form>
    </div>
  );
}
