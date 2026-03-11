export type TransactionType = "income" | "expense";

export type Category =
  | "salary"
  | "food"
  | "transport"
  | "bills"
  | "shopping"
  | "other";

export interface Transaction {
  id: string;
  date: string;
  type: TransactionType;
  category: Category;
  amount: number;
  notes: string;
}

export interface TransactionFilters {
  dateFrom?: string;
  dateTo?: string;
  category?: Category | "all";
  type?: TransactionType | "all";
}

export const CATEGORIES: { value: Category; label: string }[] = [
  { value: "salary", label: "Salary" },
  { value: "food", label: "Food" },
  { value: "transport", label: "Transport" },
  { value: "bills", label: "Bills" },
  { value: "shopping", label: "Shopping" },
  { value: "other", label: "Other" },
];

export const CATEGORY_ICONS: Record<Category, string> = {
  salary: "💼",
  food: "🍔",
  transport: "🚗",
  bills: "📄",
  shopping: "🛒",
  other: "📦",
};
