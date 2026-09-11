import React, { useEffect, useRef } from "react";
import cls from "./SearchPanel.module.scss";
import { X } from "lucide-react";
import { useSearchStore } from "@/features/search/model/useSearchStore";
import { useSearchQuery } from "@/features/search/model/useSearchQuery";
import ProductSearchCard from "@/entities/product/ui/ProductSearchCard";
import Loading from "@/shared/ui/loading/Loading";

export default function SearchPanel() {
  const isOpen = useSearchStore((s) => s.isOpen);
  const query = useSearchStore((s) => s.query);
  const results = useSearchStore((s) => s.results);
  const isLoading = useSearchStore((s) => s.isLoading);
  const setQuery = useSearchStore((s) => s.setQuery);
  const close = useSearchStore((s) => s.close);

  const inputRef = useRef(null);

  useSearchQuery();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      const timer = setTimeout(() => inputRef.current?.focus(), 400);
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = "";
      };
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") close();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [close]);

  return (
    <div className={`${cls.panel} ${isOpen ? cls.open : ""}`}>
      <div className={cls.close} onClick={close} aria-label="Закрыть поиск">
        <X size={24} strokeWidth={1.25} />
      </div>

      <div className={cls.header}>
        <div className={cls.logo}>JE CUBE</div>
      </div>
      <div className={cls.inputRow}>
        <input
          ref={inputRef}
          type="text"
          placeholder="Search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className={cls.body}>
        {isLoading && (
          <div className={cls.state}>
            <Loading size="24px" />
          </div>
        )}

        {!isLoading && query.trim() && results.length === 0 && (
          <div className={cls.state}>Ничего не найдено</div>
        )}

        {!isLoading && results.length > 0 && (
          <div className={cls.grid}>
            {results.map((item, i) => (
              <ProductSearchCard
                key={item.variantId}
                product={item}
                index={i}
                onClick={close}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
