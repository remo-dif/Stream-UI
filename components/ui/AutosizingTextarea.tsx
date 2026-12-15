import { type ComponentPropsWithoutRef, useEffect, useRef } from "react";

type AutosizingTextareaProps = Omit<ComponentPropsWithoutRef<"textarea">, "value" | "defaultValue"> & {
  value: string;
  maxHeight: number;
};

export function AutosizingTextarea({ value, maxHeight, ...props }: AutosizingTextareaProps) {
  const ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const textarea = ref.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, maxHeight)}px`;
  }, [value, maxHeight]);

  return <textarea {...props} ref={ref} value={value} />;
}
