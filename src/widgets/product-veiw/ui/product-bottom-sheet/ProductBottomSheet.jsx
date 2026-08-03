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

  const sheetRef = useRef(null);
  const [atTop, setAtTop] = useState(false);
  const startY = useRef(0);

  const handlePointerDown = (e) => {
    if (!isOpen) return;

    const sheet = sheetRef.current;

    if (sheet?.scrollTop === 0) {
      startY.current = e.clientY;
    }
  };

  const handlePointerMove = (e) => {
    if (!isOpen) return;

    const sheet = sheetRef.current;

    if (sheet?.scrollTop === 0 && e.clientY > startY.current) {
      controls.start(e);
    }
  };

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

  const handleSheetScroll = () => {
    const sheet = sheetRef.current;

    if (!sheet) return;

    setAtTop(sheet.scrollTop <= 0);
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
      drag="y"
      dragListener={false}
      dragControls={controls}
      dragConstraints={{
        top: OPEN,
        bottom: CLOSED,
      }}
      dragElastic={0.1}
      dragMomentum={true}
      onDragEnd={handleDragEnd}
      onScroll={handleSheetScroll}
      ref={sheetRef}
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
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
      >
        {children}
      </div>
    </motion.div>
  );
}
