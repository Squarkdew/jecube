import { useEffect } from "react";
import { useSearchStore } from "./useSearchStore";
import { useDebounce } from "../lib/useDebounce";
import { searchApi } from "@/entities/product/api/product.api";

export function useSearchQuery() {
  const query = useSearchStore((s) => s.query);
  const setResults = useSearchStore((s) => s.setResults);
  const setLoading = useSearchStore((s) => s.setLoading);

  const debouncedQuery = useDebounce(query, 350);

  useEffect(() => {
    const trimmed = debouncedQuery.trim();

    if (!trimmed) {
      setResults([]);
      return;
    }

    const controller = new AbortController();

    setLoading(true);

    searchApi
      .search(trimmed, controller.signal)
      .then((data) => setResults(data))
      .catch((e) => {
        if (e.name !== "CanceledError" && e.name !== "AbortError") {
          console.error("Search error:", e);
          setResults([]);
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [debouncedQuery, setResults, setLoading]);
}
