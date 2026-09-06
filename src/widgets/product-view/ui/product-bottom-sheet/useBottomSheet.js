// useBottomSheet.js
import { useRef, useCallback, useEffect, useState } from "react";

const OPEN_TRANSITION = "transform 0.4s ease-out";

const CLOSE_TRANSITION = "transform 0.45s ease-out";
const OPEN_RATIO_THRESHOLD = 0.1; // 10% высоты

const FLICK_VELOCITY = 0.5; // px/ms — резкий свайп решает исход сам

export function useBottomSheet({ peekHeight }) {
  const isAnimating = useRef(false);
  const sheetRef = useRef(null);
  const scrollRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const drag = useRef({
    mode: null,
    startY: 0,
    startTranslate: 0,
    lastY: 0,
    lastT: 0,
    velocity: 0,
  });

  const getMaxTranslate = useCallback(() => {
    const el = sheetRef.current;
    return el ? el.getBoundingClientRect().height - peekHeight : 0;
  }, [peekHeight]);

  const getCurrentTranslate = () => {
    const el = sheetRef.current;
    if (!el) return 0;
    return new DOMMatrixReadOnly(getComputedStyle(el).transform).m42;
  };

  const applyTransform = (y, animate, direction = null) => {
    const el = sheetRef.current;
    if (!el) return;

    if (!animate) {
      el.style.transition = "none";
    } else {
      el.style.transition =
        direction === "close" ? CLOSE_TRANSITION : OPEN_TRANSITION;
    }

    el.style.transform = `translate3d(0, ${y}px, 0)`;
  };

  const snapTo = useCallback(
    (open) => {
      isAnimating.current = true;

      applyTransform(
        open ? 0 : getMaxTranslate(),
        true,
        open ? "open" : "close"
      );

      setIsOpen(open);

      if (scrollRef.current) {
        scrollRef.current.style.overflowY = open ? "auto" : "hidden";
      }

      const el = sheetRef.current;
      const onTransitionEnd = (e) => {
        if (e.propertyName !== "transform") return;
        isAnimating.current = false;
        el?.removeEventListener("transitionend", onTransitionEnd);
      };
      el?.addEventListener("transitionend", onTransitionEnd);

      // страховка на случай, если transitionend не сработает
      // (например, элемент unmounted или transition прерван)
      setTimeout(() => {
        isAnimating.current = false;
      }, 500); // чуть больше чем 0.45s CLOSE_TRANSITION
    },
    [getMaxTranslate]
  );
  // начальное положение — свёрнуто
  // useBottomSheet.js
  useEffect(() => {
    const el = sheetRef.current;
    if (!el) return;

    let frame;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        // не мешаем ни драгу, ни snap-анимации
        if (drag.current.mode || isAnimating.current) return;
        applyTransform(isOpen ? 0 : getMaxTranslate(), false);
      });
    });

    ro.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
    };
  }, [isOpen, getMaxTranslate]);

  useEffect(() => {
    const onMove = (e) => {
      const s = drag.current;
      if (!s.mode) return;

      const dy = e.clientY - s.startY;
      const now = performance.now();
      s.velocity = (e.clientY - s.lastY) / (now - s.lastT || 16);
      s.lastY = e.clientY;
      s.lastT = now;

      // контент ещё не решил, скроллить или тащить шторку
      if (s.mode === "content-pending") {
        const atTop = (scrollRef.current?.scrollTop ?? 0) <= 0;
        if (dy <= 0 || !atTop) return; // тянет вверх или уже успел проскроллить — это скролл, не мешаем
        s.mode = "dragging";
        s.startTranslate = 0;
      }

      if (s.mode !== "dragging") return;

      e.preventDefault(); // важно: только когда реально тащим шторку
      const max = getMaxTranslate();
      const next = Math.max(0, Math.min(max, s.startTranslate + dy));
      applyTransform(next, false);
    };

    const onUp = () => {
      const s = drag.current;
      if (s.mode === "dragging") {
        const max = getMaxTranslate();
        const current = getCurrentTranslate();
        const fast = Math.abs(s.velocity) > FLICK_VELOCITY;
        let open;
        if (fast) {
          // резкий флик — направление решает всё, без порога
          open = s.velocity < 0;
        } else if (s.startOpen) {
          // начали открытыми: закрыть, если утянули вниз больше чем на 10% от max
          open = current < max * OPEN_RATIO_THRESHOLD;
        } else {
          // начали закрытыми: открыть, если утянули вверх больше чем на 10% от max
          open = current < max * (1 - OPEN_RATIO_THRESHOLD);
        }

        snapTo(open);
      }
      drag.current.mode = null;
    };

    window.addEventListener("pointermove", onMove, { passive: false });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [getMaxTranslate, snapTo]);

  const onHandlePointerDown = (e) => {
    drag.current = {
      mode: "dragging",
      startY: e.clientY,
      startTranslate: isOpen ? 0 : getMaxTranslate(),
      startOpen: isOpen,
      lastY: e.clientY,
      lastT: performance.now(),
      velocity: 0,
    };
  };

  const onContentPointerDown = (e) => {
    const atTop = (scrollRef.current?.scrollTop ?? 0) <= 0;

    // тащить контент можно только когда шторка открыта и докручена до верха
    if (!isOpen || !atTop) return;

    drag.current = {
      mode: "content-pending", // решение (drag / scroll) примем на первом move
      startY: e.clientY,
      startTranslate: 0,
      startOpen: true,
      lastY: e.clientY,
      lastT: performance.now(),
      velocity: 0,
    };
  };

  return {
    sheetRef,
    scrollRef,
    isOpen,
    open: () => snapTo(true),
    close: () => snapTo(false),
    handlers: { onHandlePointerDown, onContentPointerDown },
  };
}
