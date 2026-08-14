import { useEffect } from "react";
import { useAuthStore } from "@/features/auth/model/useAuthStore";
import { useWishlistStore } from "./useWishlistStore";
import { localWishlistApi } from "../api/localWishlist.api";
import { remoteWishlistApi } from "../api/remoteWishlist.api";
import { getGuestWishlist } from "@/entities/product/api/product.api";

export function useInitWishlist() {
  const isAuth = useAuthStore((s) => s.isAuth);
  const isAuthChecking = useAuthStore((s) => s.isAuthChecking);

  const setWishlist = useWishlistStore((s) => s.setWishlist);
  const setLoading = useWishlistStore((s) => s.setLoading);

  useEffect(() => {
    if (isAuthChecking) return;

    const init = async () => {
      setLoading(true);

      try {
        const localIds = localWishlistApi.getIds();

        console.log(localIds);

        if (isAuth) {
          const items = localIds.length
            ? await remoteWishlistApi.syncLocalWishlist(localIds)
            : await remoteWishlistApi.getWishlist();

          console.log("REMOTE ITEMS:", items);

          setWishlist(items);

          if (localIds.length) {
            localWishlistApi.clear();
          }
        } else {
          if (!localIds.length) {
            setWishlist([]);
            return;
          }

          const items = await getGuestWishlist(localIds);

          console.log("GUEST ITEMS:", items);

          setWishlist(items);
        }
      } catch (error) {
        console.error("WISHLIST INIT ERROR:", error);
        setWishlist([]);
      } finally {
        setLoading(false);
      }
    };

    init();
  }, [isAuth, isAuthChecking, setWishlist, setLoading]);
}
