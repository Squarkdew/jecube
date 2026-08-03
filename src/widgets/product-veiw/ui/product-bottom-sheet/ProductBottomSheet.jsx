import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useDragControls,
  animate,
} from "framer-motion";

import cls from "./ProductBottomSheet.module.scss";

export default function ProductBottomSheet({ children }) {
  const controls = useDragControls();

  const y = useMotionValue(0);

  const CLOSED_VISIBLE_HEIGHT = 120;

  const OPEN = 0;

  const CLOSED = window.innerHeight - CLOSED_VISIBLE_HEIGHT - 56;

  const DISTANCE = CLOSED - OPEN;

  const THRESHOLD = DISTANCE * 0.1;

  const [isOpen, setIsOpen] = useState(false);

  const contentRef = useRef(null);
  const [canDrag, setCanDrag] = useState(false);

  const snapTo = (position) => {
    animate(y, position, {
      type: "spring",
      damping: 30,
      stiffness: 300,
    });

    setIsOpen(position === OPEN);
  };

  const handleDragEnd = () => {
    const current = y.get();

    // сейчас открыт
    if (isOpen) {
      if (current - OPEN > THRESHOLD) {
        snapTo(CLOSED);
      } else {
        snapTo(OPEN);
      }

      return;
    }

    // сейчас закрыт

    if (CLOSED - current > THRESHOLD) {
      snapTo(OPEN);
    } else {
      snapTo(CLOSED);
    }
  };

  const handleContentScroll = () => {
    const el = contentRef.current;

    if (!el) return;

    setCanDrag(el.scrollTop <= 0);
  };

  return (
    <motion.div
      className={cls.sheet}
      style={{
        y,
        overflow: isOpen ? "auto" : "hidden",
      }}
      initial={{
        y: CLOSED,
      }}
      drag={canDrag ? "y" : false}
      dragListener={false}
      dragControls={controls}
      dragConstraints={{
        top: OPEN,
        bottom: CLOSED,
      }}
      dragElastic={0.1}
      dragMomentum={true}
      onDragEnd={handleDragEnd}
    >
      <div
        className={cls.handle}
        onPointerDown={(event) => {
          controls.start(event);
        }}
      >
        <div className={cls.line} />
      </div>

      <div
        className={cls.content}
        ref={contentRef}
        onScroll={handleContentScroll}
      >
        {children}
      </div>
    </motion.div>
  );
}
