const nairaFormatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
});

export function formatCurrency(amount) {
  return nairaFormatter.format(Number(amount));
}
