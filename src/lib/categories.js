// Category choices and defaults. No database code here, so both the browser and
// the server can use it.

export const CATEGORY_NAME_MAX = 40;

export const CATEGORY_TYPES = ["expense", "income"];

// Saved as the key ("red"). The hex values can be reused in charts.
export const CATEGORY_COLORS = {
  red: "#dc2626",
  orange: "#ea580c",
  amber: "#d97706",
  green: "#16a34a",
  teal: "#0d9488",
  sky: "#0284c7",
  blue: "#2563eb",
  violet: "#7c3aed",
  pink: "#db2777",
  gray: "#64748b",
};

// Saved as the name. The pictures are in components/categories/CategoryIcon.js.
export const CATEGORY_ICONS = [
  "food", "coffee", "transport", "car", "travel", "home",
  "bills", "electricity", "phone", "shopping", "health", "fitness",
  "education", "entertainment", "child", "pet", "repair", "salary",
  "freelance", "work", "savings", "investment", "gift", "other",
];

// Shown when a category can't be found
export const NO_CATEGORY = { name: "No category", icon: "other", color: "gray" };

export const DEFAULT_CATEGORIES = [
  { type: "expense", name: "Food", icon: "food", color: "orange" },
  { type: "expense", name: "Transport", icon: "transport", color: "sky" },
  { type: "expense", name: "Rent", icon: "home", color: "violet" },
  { type: "expense", name: "Bills", icon: "bills", color: "amber" },
  { type: "expense", name: "Shopping", icon: "shopping", color: "pink" },
  { type: "expense", name: "Health", icon: "health", color: "red" },
  { type: "expense", name: "Education", icon: "education", color: "blue" },
  { type: "expense", name: "Entertainment", icon: "entertainment", color: "teal" },
  { type: "expense", name: "Other", icon: "other", color: "gray" },
  { type: "income", name: "Salary", icon: "salary", color: "green" },
  { type: "income", name: "Freelance", icon: "freelance", color: "blue" },
  { type: "income", name: "Gift", icon: "gift", color: "pink" },
  { type: "income", name: "Other", icon: "other", color: "gray" },
];
