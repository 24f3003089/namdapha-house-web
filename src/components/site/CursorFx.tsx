"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE =
  "a, button, [role='button'], summary, input, textarea, select, label, [data-cursor]";
const FORM_FIELD = "input, textarea, select, [contenteditable='true']";

/**
 * A dot that tracks the pointer exactly and a ring that trails behind it.
 * The ring grows over interactive elements and can show a short label from
 * `data-cursor-label`. Skipped entirely for touch/coarse pointers and for
 * visitors who prefer reduced motion, and form fields keep the native caret.
 */
export function CursorFx() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    const root = document.documentElement;
    root.classList.add("cursor-fx");

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let ringX = targetX;
    let ringY = targetY;
    let frame = 0;
    let started = false;
    let fieldHovered = false;

    const setVisibility = (visible: boolean) => {
      const value = visible ? "true" : "false";
      dot.dataset.visible = value;
      ring.dataset.visible = value;
      if (!visible) label.dataset.visible = "false";
    };

    const paint = () => {
      ringX += (targetX - ringX) * 0.3;
      ringY += (targetY - ringY) * 0.3;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      label.style.transform = `translate3d(${targetX + 20}px, ${targetY + 22}px, 0)`;
      frame = window.requestAnimationFrame(paint);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      targetX = event.clientX;
      targetY = event.clientY;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;

      if (!started) {
        started = true;
        ringX = targetX;
        ringY = targetY;
        setVisibility(true);
        frame = window.requestAnimationFrame(paint);
      }

      if (fieldHovered) {
        setVisibility(false);
      } else if (started && dot.dataset.visible !== "true") {
        setVisibility(true);
      }
    };

    const onPointerOver = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const interactive = target.closest(INTERACTIVE);
      const labelled = target.closest<HTMLElement>("[data-cursor-label]");
      const field = target.closest(FORM_FIELD);
      const inNav = target.closest("header");

      fieldHovered = Boolean(field);
      if (fieldHovered) {
        setVisibility(false);
        return;
      }
      if (started) setVisibility(true);

      ring.classList.toggle("is-active", Boolean(interactive));
      ring.classList.toggle("is-nav", Boolean(inNav));
      dot.classList.toggle("is-active", Boolean(interactive));
      dot.classList.toggle("is-nav", Boolean(inNav));

      const text = labelled?.dataset.cursorLabel?.trim();
      if (text) {
        label.textContent = text;
        label.dataset.visible = "true";
        ring.classList.add("has-label");
      } else {
        label.dataset.visible = "false";
        ring.classList.remove("has-label");
      }
    };

    const onLeave = () => setVisibility(false);
    const onEnter = () => {
      if (started && !fieldHovered) setVisibility(true);
    };
    const onMotionChange = () => {
      if (reducedMotion.matches) {
        window.cancelAnimationFrame(frame);
        root.classList.remove("cursor-fx");
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerover", onPointerOver, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerenter", onEnter);
    reducedMotion.addEventListener("change", onMotionChange);

    return () => {
      window.cancelAnimationFrame(frame);
      root.classList.remove("cursor-fx");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerenter", onEnter);
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-fx-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-fx-ring" aria-hidden="true" />
      <div ref={labelRef} className="cursor-fx-label" aria-hidden="true" />
    </>
  );
}
