import React, { useEffect, useRef } from "react";

const TRAIL_LENGTH = 9;

function CustomCursor() {
  const cursorRef = useRef(null);
  const trailRefs = useRef([]);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reducedMotion.matches) return undefined;

    const cursor = cursorRef.current;
    const points = Array.from({ length: TRAIL_LENGTH }, () => ({ x: 0, y: 0 }));
    let pointer = { x: 0, y: 0 };
    let visible = false;
    let frameId = 0;

    document.documentElement.classList.add("custom-cursor-enabled");

    function animateTrail() {
      let previous = pointer;
      let isMoving = false;

      points.forEach((point, index) => {
        point.x += (previous.x - point.x) * 0.24;
        point.y += (previous.y - point.y) * 0.24;

        if (Math.abs(previous.x - point.x) > 0.2 || Math.abs(previous.y - point.y) > 0.2) {
          isMoving = true;
        }

        const trailDot = trailRefs.current[index];
        if (trailDot) {
          trailDot.style.transform = `translate3d(${point.x}px, ${point.y}px, 0)`;
        }
        previous = point;
      });

      if (cursor) {
        cursor.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`;
      }
      frameId = isMoving ? window.requestAnimationFrame(animateTrail) : 0;
    }

    function scheduleTrail() {
      if (!frameId) frameId = window.requestAnimationFrame(animateTrail);
    }

    function show(event) {
      if (event.pointerType === "touch") return;
      pointer = { x: event.clientX, y: event.clientY };
      if (!visible) {
        visible = true;
        points.forEach((point) => {
          point.x = pointer.x;
          point.y = pointer.y;
        });
        cursor?.classList.add("custom-cursor--visible");
        trailRefs.current.forEach((dot) => dot?.classList.add("cursor-trail-dot--visible"));
      }
      scheduleTrail();
    }

    function move(event) {
      if (event.pointerType === "touch") return;
      pointer = { x: event.clientX, y: event.clientY };
      if (!visible) {
        show(event);
      } else {
        scheduleTrail();
      }
    }

    function hide() {
      visible = false;
      cursor?.classList.remove("custom-cursor--visible", "custom-cursor--hovering");
      trailRefs.current.forEach((dot) => dot?.classList.remove("cursor-trail-dot--visible"));
    }

    function updateHover(event) {
      if (!(event.target instanceof Element)) return;
      const nextTarget = event.relatedTarget instanceof Element
        ? event.relatedTarget.closest("a, button, input, select, textarea, [role='button']")
        : null;
      const currentTarget = event.target.closest("a, button, input, select, textarea, [role='button']");

      if (event.type === "pointerover" && currentTarget) {
        cursor?.classList.add("custom-cursor--hovering");
      } else if (event.type === "pointerout" && currentTarget && !nextTarget) {
        cursor?.classList.remove("custom-cursor--hovering");
      }
    }

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerenter", show);
    document.documentElement.addEventListener("pointerleave", hide);
    document.addEventListener("pointerover", updateHover);
    document.addEventListener("pointerout", updateHover);

    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerenter", show);
      document.documentElement.removeEventListener("pointerleave", hide);
      document.removeEventListener("pointerover", updateHover);
      document.removeEventListener("pointerout", updateHover);
      if (frameId) window.cancelAnimationFrame(frameId);
      document.documentElement.classList.remove("custom-cursor-enabled");
    };
  }, []);

  return (
    <div className="cursor-layer" aria-hidden="true">
      {Array.from({ length: TRAIL_LENGTH }, (_, index) => (
        <span
          className={`cursor-trail-dot cursor-trail-dot--${index + 1}`}
          key={index}
          ref={(element) => {
            trailRefs.current[index] = element;
          }}
        />
      ))}
      <span className="custom-cursor" ref={cursorRef}>
        <span className="custom-cursor-dot" />
        <span className="custom-cursor-ring" />
        <span className="custom-cursor-outline" />
      </span>
    </div>
  );
}

export default CustomCursor;
