const tomanFormatter = new Intl.NumberFormat("fa-IR");

/** Formats a toman amount with Persian digits and separators. */
export function formatToman(amount: number) {
  return `${tomanFormatter.format(amount)} تومان`;
}
