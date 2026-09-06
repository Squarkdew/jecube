// ProductBottomSheet.jsx
import React from "react";
import { useBottomSheet } from "./useBottomSheet";
import cls from "./ProductBottomSheet.module.scss";

export default function ProductBottomSheet({
  children,
  sheetRef,
  scrollRef,
  isOpen,
  handlers,
}) {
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
        <div className={cls.content}>{children}</div>
      </div>
    </div>
  );
}
