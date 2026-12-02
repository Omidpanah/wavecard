/**
 * Main navigation, shared by the desktop nav, the mobile menu and the footer.
 * Links start with "/" so they also work from pages other than home.
 */
export const mainNav = [
  { href: "/#popular-products", label: "محصولات محبوب" },
  { href: "/#brands", label: "کارت‌ها" },
  { href: "/#faq", label: "سؤالات متداول" },
] as const;

export const legalNav = [
  { href: "/terms", label: "قوانین و مقررات" },
  { href: "/privacy", label: "حریم خصوصی" },
] as const;
