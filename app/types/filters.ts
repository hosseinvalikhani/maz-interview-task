export type SortOption =
  | "default"
  | "rate-asc"
  | "rate-desc"
  | "count-asc"
  | "count-desc";

export type FilterType = "search" | "sort" | "category";

export interface ActiveFilter {
  id: string;
  type: FilterType;
  title: string;
  icon?: Component;
}
