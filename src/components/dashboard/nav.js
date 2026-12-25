// Sidebar links. The top bar also reads its page title from here.
// icon: the path of a 24x24 outline icon
export const NAV_LINKS = [
  { href: "/dashboard", label: "Overview", icon: "M4 4h6v7H4zM14 4h6v4h-6zM14 12h6v8h-6zM4 15h6v5H4z" },
  { href: "/dashboard/transactions", label: "Transactions", icon: "M7 4v16M7 4 3 8M7 4l4 4M17 20V4M17 20l4-4M17 20l-4-4" },
  { href: "/dashboard/budgets", label: "Budgets", icon: "M12 3a9 9 0 1 0 9 9h-9zM16 3.9A9 9 0 0 1 20.1 8H16z" },
  { href: "/dashboard/categories", label: "Categories", icon: "M3 4v7l9 9 8-8-9-8zM7.5 8h.01" },
  { href: "/dashboard/settings", label: "Settings", icon: "M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4" },
];

// Overview matches only its own page; the others also match pages inside them
export function isActiveLink(href, pathname) {
  if (href === "/dashboard") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}
