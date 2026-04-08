import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import {
  ChevronDown,
  ChevronUp,
  RotateCcw,
  ShoppingBag,
  SlidersHorizontal,
} from "lucide-react";
import { useState } from "react";
import { ProductCard } from "../components/ProductCard";
import { useFilteredProducts } from "../hooks/useProducts";
import { useFilters } from "../store/filterContext";
import {
  CATEGORY_FILTERS,
  type Category,
  GENDER_FILTERS,
  type Gender,
} from "../types";

function ProductCardSkeleton({ id }: { id: string }) {
  return (
    <div
      key={id}
      className="rounded-xl overflow-hidden bg-card border border-border"
    >
      <Skeleton className="aspect-[3/4] w-full" />
      <div className="p-4 space-y-2">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-9 w-full mt-3" />
      </div>
    </div>
  );
}

const SKELETON_IDS = [
  "sk-1",
  "sk-2",
  "sk-3",
  "sk-4",
  "sk-5",
  "sk-6",
  "sk-7",
  "sk-8",
];

interface FilterPillProps {
  label: string;
  active: boolean;
  onClick: () => void;
  ocid: string;
}

function FilterPill({ label, active, onClick, ocid }: FilterPillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid={ocid}
      className={cn(
        "px-3 py-1.5 rounded-full text-xs font-semibold border transition-smooth",
        active
          ? "bg-accent text-accent-foreground border-accent"
          : "bg-card text-muted-foreground border-border hover:border-accent/50 hover:text-foreground",
      )}
    >
      {label}
    </button>
  );
}

interface SidebarFilterProps {
  selectedGender: Gender;
  selectedCategory: Category;
  onGenderChange: (g: Gender) => void;
  onCategoryChange: (c: Category) => void;
  onReset: () => void;
  activeCount: number;
}

function SidebarFilter({
  selectedGender,
  selectedCategory,
  onGenderChange,
  onCategoryChange,
  onReset,
  activeCount,
}: SidebarFilterProps) {
  return (
    <aside className="w-52 shrink-0 hidden lg:block" data-ocid="filter-sidebar">
      <div className="sticky top-[124px]">
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-accent" />
              <span className="font-display font-semibold text-sm text-foreground">
                Filters
              </span>
              {activeCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center">
                  {activeCount}
                </span>
              )}
            </div>
            {activeCount > 0 && (
              <button
                type="button"
                onClick={onReset}
                className="text-xs text-muted-foreground hover:text-accent transition-colors duration-200 flex items-center gap-1"
                data-ocid="filter-reset"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            )}
          </div>

          <div className="space-y-5">
            <div>
              <p className="text-[10px] font-display font-bold uppercase tracking-widest text-muted-foreground mb-3">
                Gender
              </p>
              <div className="flex flex-col gap-1.5">
                {GENDER_FILTERS.map((f) => (
                  <FilterPill
                    key={f.value}
                    label={f.label}
                    active={selectedGender === f.value}
                    onClick={() => onGenderChange(f.value)}
                    ocid={`sidebar-gender-${f.value}`}
                  />
                ))}
              </div>
            </div>

            <div className="h-px bg-border" />

            <div>
              <p className="text-[10px] font-display font-bold uppercase tracking-widest text-muted-foreground mb-3">
                Category
              </p>
              <div className="flex flex-col gap-1.5">
                {CATEGORY_FILTERS.map((f) => (
                  <FilterPill
                    key={f.value}
                    label={f.label}
                    active={selectedCategory === f.value}
                    onClick={() => onCategoryChange(f.value)}
                    ocid={`sidebar-category-${f.value}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

interface MobileFilterPanelProps {
  selectedGender: Gender;
  selectedCategory: Category;
  onGenderChange: (g: Gender) => void;
  onCategoryChange: (c: Category) => void;
  onReset: () => void;
  activeCount: number;
}

function MobileFilterPanel({
  selectedGender,
  selectedCategory,
  onGenderChange,
  onCategoryChange,
  onReset,
  activeCount,
}: MobileFilterPanelProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden mb-5" data-ocid="filter-mobile">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg text-sm font-semibold text-foreground hover:border-accent/50 transition-smooth"
        data-ocid="filter-mobile-toggle"
      >
        <SlidersHorizontal className="w-4 h-4 text-accent" />
        Filters
        {activeCount > 0 && (
          <span className="w-5 h-5 rounded-full bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center">
            {activeCount}
          </span>
        )}
        {open ? (
          <ChevronUp className="w-4 h-4 ml-auto" />
        ) : (
          <ChevronDown className="w-4 h-4 ml-auto" />
        )}
      </button>

      {open && (
        <div className="mt-3 bg-card border border-border rounded-xl p-4 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-display font-bold uppercase tracking-widest text-muted-foreground">
              Gender
            </p>
            {activeCount > 0 && (
              <button
                type="button"
                onClick={onReset}
                className="text-xs text-muted-foreground hover:text-accent transition-colors duration-200 flex items-center gap-1"
                data-ocid="filter-reset-mobile"
              >
                <RotateCcw className="w-3 h-3" />
                Reset all
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {GENDER_FILTERS.map((f) => (
              <FilterPill
                key={f.value}
                label={f.label}
                active={selectedGender === f.value}
                onClick={() => onGenderChange(f.value)}
                ocid={`mobile-gender-${f.value}`}
              />
            ))}
          </div>

          <div className="h-px bg-border" />

          <p className="text-[10px] font-display font-bold uppercase tracking-widest text-muted-foreground">
            Category
          </p>
          <div className="flex flex-wrap gap-2">
            {CATEGORY_FILTERS.map((f) => (
              <FilterPill
                key={f.value}
                label={f.label}
                active={selectedCategory === f.value}
                onClick={() => onCategoryChange(f.value)}
                ocid={`mobile-category-${f.value}`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function ProductGrid() {
  const { filters, setGender, setCategory, resetFilters } = useFilters();
  const { gender, category, searchTerm } = filters;

  const { data: products, isLoading } = useFilteredProducts(
    gender,
    category,
    searchTerm,
  );

  const all = products ?? [];

  // Count active non-default filters
  const activeCount = (gender !== "all" ? 1 : 0) + (category !== "all" ? 1 : 0);

  const featured = all.filter((p) => p.badge).slice(0, 2);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
      {/* Hero banner — only show when on default view */}
      {gender === "all" && category === "all" && !searchTerm && (
        <section
          className="relative rounded-2xl overflow-hidden bg-secondary mb-10"
          data-ocid="hero-banner"
        >
          <div className="flex flex-col md:flex-row items-center gap-6 p-8 md:p-12">
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-2">
                New Season Arrivals
              </p>
              <h1 className="font-display font-bold text-3xl md:text-5xl text-foreground leading-tight mb-4">
                WOMEN + MEN
                <br />
                <span className="text-accent">FEATURED ARRIVALS</span>
              </h1>
              <p className="text-muted-foreground text-sm md:text-base mb-6 max-w-md">
                Discover our latest collection — thoughtfully designed clothes,
                shoes, and essentials for modern living.
              </p>
              <Link
                to="/"
                className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold px-6 py-3 rounded-lg hover:bg-accent/90 transition-smooth text-sm"
                data-ocid="hero-shop-now"
              >
                Shop Now <ShoppingBag className="w-4 h-4" />
              </Link>
            </div>
            {featured.length >= 2 && (
              <div className="hidden md:flex gap-3 shrink-0">
                {featured.map((p) => (
                  <Link
                    key={p.id}
                    to="/product/$id"
                    params={{ id: String(p.id) }}
                    className="w-36 h-48 rounded-xl overflow-hidden bg-muted block"
                  >
                    <img
                      src={p.imageUrl}
                      alt={p.name}
                      className="w-full h-full object-cover transition-smooth hover:scale-105"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          "/assets/images/placeholder.svg";
                      }}
                    />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Main content: sidebar + grid */}
      <div className="flex gap-8 items-start">
        {/* Desktop sidebar filter */}
        <SidebarFilter
          selectedGender={gender}
          selectedCategory={category}
          onGenderChange={setGender}
          onCategoryChange={setCategory}
          onReset={resetFilters}
          activeCount={activeCount}
        />

        {/* Products area */}
        <div className="flex-1 min-w-0">
          {/* Mobile filter panel */}
          <MobileFilterPanel
            selectedGender={gender}
            selectedCategory={category}
            onGenderChange={setGender}
            onCategoryChange={setCategory}
            onReset={resetFilters}
            activeCount={activeCount}
          />

          {/* Results header */}
          <div className="flex items-center justify-between mb-5">
            <h2
              className="font-display font-bold text-lg text-foreground"
              data-ocid="product-count"
            >
              {isLoading
                ? "Loading…"
                : `${all.length} Product${all.length !== 1 ? "s" : ""}`}
            </h2>
            {(activeCount > 0 || searchTerm) && (
              <div className="flex items-center gap-2">
                {searchTerm && (
                  <span className="text-xs text-muted-foreground">
                    "{searchTerm}"
                  </span>
                )}
                {activeCount > 0 && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-xs text-accent hover:underline flex items-center gap-1"
                    data-ocid="clear-filters"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Clear filters
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Grid or states */}
          {isLoading ? (
            <div
              className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5"
              data-ocid="products-skeleton"
            >
              {SKELETON_IDS.map((id) => (
                <ProductCardSkeleton key={id} id={id} />
              ))}
            </div>
          ) : all.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-24 text-center"
              data-ocid="products-empty"
            >
              <ShoppingBag className="w-16 h-16 text-muted-foreground mb-4 opacity-40" />
              <h3 className="font-display font-semibold text-foreground text-xl mb-2">
                No products found
              </h3>
              <p className="text-muted-foreground text-sm mb-5">
                Try adjusting your filters or search term.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-smooth text-sm"
                data-ocid="empty-reset-filters"
              >
                <RotateCcw className="w-4 h-4" />
                Reset Filters
              </button>
            </div>
          ) : (
            <div
              className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5"
              data-ocid="products-grid"
            >
              {all.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
