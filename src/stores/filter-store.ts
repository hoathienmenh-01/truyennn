import { create } from "zustand";

interface FilterState {
  search: string;
  category: string;
  minPrice: number | undefined;
  maxPrice: number | undefined;
  sort: string;
  page: number;
  limit: number;
  setSearch: (search: string) => void;
  setCategory: (category: string) => void;
  setPriceRange: (min: number | undefined, max: number | undefined) => void;
  setSort: (sort: string) => void;
  setPage: (page: number) => void;
  resetFilters: () => void;
}

const defaultFilters = {
  search: "",
  category: "",
  minPrice: undefined,
  maxPrice: undefined,
  sort: "newest",
  page: 1,
  limit: 12,
};

export const useFilterStore = create<FilterState>((set) => ({
  ...defaultFilters,

  setSearch: (search) => set({ search, page: 1 }),
  setCategory: (category) => set({ category, page: 1 }),
  setPriceRange: (min, max) => set({ minPrice: min, maxPrice: max, page: 1 }),
  setSort: (sort) => set({ sort, page: 1 }),
  setPage: (page) => set({ page }),
  resetFilters: () => set(defaultFilters),
}));