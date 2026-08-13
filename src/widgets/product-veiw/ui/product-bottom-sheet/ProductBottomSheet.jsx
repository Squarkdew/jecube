// ProductBottomSheet.jsx
import React from "react";
import { useBottomSheet } from "./useBottomSheet";
import cls from "./ProductBottomSheet.module.scss";

const PEEK_HEIGHT = 120; // высота видимой части в свёрнутом виде — подберите под макет

export default function ProductBottomSheet({ children }) {
  const { sheetRef, scrollRef, isOpen, handlers } = useBottomSheet({
    peekHeight: PEEK_HEIGHT,
  });

  return (
    <div ref={sheetRef} className={cls.sheet} data-open={isOpen}>
      <div
        ref={scrollRef}
        className={`${cls.scroll} ${!isOpen ? cls.scrollLocked : ""}`}
        onPointerDown={handlers.onContentPointerDown}
      >
        <div
          className={cls.handle}
          onPointerDown={handlers.onHandlePointerDown}
        >
          <div className={cls.line} />
        </div>
        <div className={cls.content}>{children({ isOpen })}</div>
      </div>
    </div>
  );
}
