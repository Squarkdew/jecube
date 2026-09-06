const STORAGE_KEY = "cart";

export const localCartApi = {
  get() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    } catch {
      return [];
    }
  },

  add(variantId) {
    const items = this.get();

    const item = items.find((item) => item.variantId === variantId);

    if (item) {
      item.quantity += 1;
    } else {
      items.push({
        variantId,
        quantity: 1,
      });
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  },

  remove(variantId) {
    const items = this.get();

    const item = items.find((item) => item.variantId === variantId);

    if (!item) return;

    if (item.quantity <= 1) {
      const filtered = items.filter((item) => item.variantId !== variantId);

      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));

      return;
    }

    item.quantity -= 1;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  },

  clear() {
    localStorage.removeItem(STORAGE_KEY);
  },
};
