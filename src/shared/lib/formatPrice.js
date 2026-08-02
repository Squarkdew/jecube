export function formatPrice(price) {
  try {
    const number = new Intl.NumberFormat("en-US", {
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(price);

    return `$ ${number}`;
  } catch {
    return String(price);
  }
}
