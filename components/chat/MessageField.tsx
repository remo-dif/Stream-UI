import { useId, type KeyboardEventHandler, type ReactNode } from "react";
import { AutosizingTextarea } from "@/components/ui/AutosizingTextarea";
import { cn } from "@/lib/utils";

interface MessageFieldProps {
  value: string;
  disabled?: boolean;
  onChange: (value: string) => void;
  onKeyDown: KeyboardEventHandler<HTMLTextAreaElement>;
  action: ReactNode;
}

export function MessageField({ value, disabled, onChange, onKeyDown, action }: MessageFieldProps) {
  const inputId = useId();
  const hintId = useId();

  return (
    <>
      <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium">
        Message
      </label>
      <div
        className={cn(
          "flex items-end gap-2 rounded-2xl border bg-card px-3 py-2 shadow-sm transition-colors",
          disabled
            ? "border-border opacity-60"
            : "border-border focus-within:border-primary/50 focus-within:shadow-md focus-within:shadow-primary/5",
        )}
      >
        <AutosizingTextarea
          id={inputId}
          aria-describedby={hintId}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={onKeyDown}
          disabled={disabled}
          rows={1}
          maxHeight={180}
          className="flex-1 resize-none bg-transparent text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none min-h-[36px] max-h-[180px] py-2 leading-relaxed"
        />
        {action}
      </div>
      <div className="flex items-center justify-between mt-1.5 px-1">
        <p id={hintId} className="text-xs text-muted-foreground">
          Enter to send, Shift+Enter for a new line.
        </p>
        <span className="shrink-0 pl-2 text-xs text-muted-foreground">
          {value.length > 0 && `${value.length} chars`}
        </span>
      </div>
    </>
  );
}
