import { createContext, useContext, useState } from "react";
import type { Category, Gender } from "../types";

export interface FilterState {
  gender: Gender;
  category: Category;
  searchTerm: string;
}

interface FilterContextValue {
  filters: FilterState;
  setGender: (g: Gender) => void;
  setCategory: (c: Category) => void;
  setSearchTerm: (term: string) => void;
  resetFilters: () => void;
}

const FilterContext = createContext<FilterContextValue | null>(null);

export function FilterProvider({ children }: { children: React.ReactNode }) {
  const [gender, setGender] = useState<Gender>("all");
  const [category, setCategory] = useState<Category>("all");
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <FilterContext.Provider
      value={{
        filters: { gender, category, searchTerm },
        setGender,
        setCategory,
        setSearchTerm,
        resetFilters: () => {
          setGender("all");
          setCategory("all");
          setSearchTerm("");
        },
      }}
    >
      {children}
    </FilterContext.Provider>
  );
}

export function useFilters(): FilterContextValue {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error("useFilters must be used inside FilterProvider");
  return ctx;
}
