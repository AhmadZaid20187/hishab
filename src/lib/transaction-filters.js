import { CATEGORY_TYPES } from "@/lib/categories";
import { isValidDate } from "@/lib/format";

export const SEARCH_MAX = 100;
export const NO_FILTERS = { q: "", type: "", category: "", from: "", to: "" };

const first = (value) => (Array.isArray(value) ? value[0] : value) ?? "";

// Reads filters from the page's searchParams. Anything invalid is ignored,
// because people can type whatever they like in the URL.
export function parseFilters(params) {
  const type = first(params.type);
  const category = first(params.category);
  const from = first(params.from);
  const to = first(params.to);

  return {
    q: first(params.q).trim().slice(0, SEARCH_MAX),
    type: CATEGORY_TYPES.includes(type) ? type : "",
    category: /^[a-f\d]{24}$/.test(category) ? category : "",
    from: isValidDate(from) ? from : "",
    to: isValidDate(to) ? to : "",
  };
}

export function parsePage(params) {
  const page = first(params.page);
  return /^[1-9]\d{0,6}$/.test(page) ? Number(page) : 1;
}

// { type: "income", ... } -> "type=income". Page 1 is left out, so changing a
// filter always goes back to page 1.
export function toQueryString(filters, page = 1) {
  const params = new URLSearchParams();
  for (const key of Object.keys(NO_FILTERS)) {
    if (filters[key]) params.set(key, filters[key]);
  }
  if (page > 1) params.set("page", String(page));
  return params.toString();
}
