const STORAGE_KEY = "wishlist_ids";

export const localWishlistApi = {
  getIds() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    } catch {
      return [];
    }
  },
  addId(id) {
    const ids = new Set(this.getIds());
    ids.add(id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
  },
  removeId(id) {
    const ids = this.getIds().filter((i) => i !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  },
  clear() {
    localStorage.removeItem(STORAGE_KEY);
  },
};
