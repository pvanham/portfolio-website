"use client";

/** Button that fires once per tap. Touch input listens for `pointerup` as well as `click`, and the second of the pair is ignored. */

import { useRef } from "react";

const DUPLICATE_TAP_MS = 450;

interface TapButtonProps
  extends Omit<
    React.ComponentPropsWithoutRef<"button">,
    "onClick" | "onPointerUp" | "type"
  > {
  onTap: () => void;
}

export function TapButton({ onTap, ...props }: TapButtonProps) {
  const lastTapRef = useRef(Number.NEGATIVE_INFINITY);

  const tap = (timeStamp: number) => {
    if (timeStamp - lastTapRef.current < DUPLICATE_TAP_MS) return;
    lastTapRef.current = timeStamp;
    onTap();
  };

  return (
    <button
      type="button"
      {...props}
      onPointerUp={(event) => {
        if (event.pointerType === "mouse") return;
        tap(event.timeStamp);
      }}
      onClick={(event) => {
        event.preventDefault();
        tap(event.timeStamp);
      }}
    />
  );
}
