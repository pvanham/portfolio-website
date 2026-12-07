"use client";

/** Starter questions. Most visitors will not invent a question from a blank box. */

import { useRef, type MouseEvent, type PointerEvent } from "react";
import { chatPrompts } from "@/data/chat-prompts";
import { cn } from "@/lib/utils";

interface SuggestedPromptsProps {
  onSelect: (prompt: string) => void;
  className?: string;
}

export function SuggestedPrompts({
  onSelect,
  className,
}: SuggestedPromptsProps) {
  const lastTapRef = useRef(0);

  const choose = (prompt: string) => {
    const now = Date.now();
    if (now - lastTapRef.current < 450) return;
    lastTapRef.current = now;
    onSelect(prompt);
  };

  return (
    <div className={cn("relative z-10 flex flex-wrap gap-2", className)}>
      {chatPrompts.map((prompt) => (
        <button
          key={prompt}
          type="button"
          onPointerUp={(event: PointerEvent<HTMLButtonElement>) => {
            if (event.pointerType === "mouse") return;
            choose(prompt);
          }}
          onClick={(event: MouseEvent<HTMLButtonElement>) => {
            event.preventDefault();
            choose(prompt);
          }}
          className="border-border bg-secondary/40 text-foreground hover:border-primary/50 hover:text-primary focus-visible:ring-ring cursor-pointer touch-manipulation rounded-full border px-3 py-2.5 text-left text-base transition-colors focus-visible:ring-2 focus-visible:outline-none"
        >
          {prompt}
        </button>
      ))}
    </div>
  );
}
