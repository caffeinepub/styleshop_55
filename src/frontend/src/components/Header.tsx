import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useCartStore } from "../store/cartStore";
import { CATEGORY_FILTERS, GENDER_FILTERS } from "../types";
import type { Category, Gender } from "../types";

interface HeaderProps {
  selectedGender: Gender;
  selectedCategory: Category;
  onGenderChange: (g: Gender) => void;
  onCategoryChange: (c: Category) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

function DWMonogram({ size = 48 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Dammy's Wardrobe logo"
      role="img"
    >
      {/* Outer circle ring */}
      <circle
        cx="24"
        cy="24"
        r="22.5"
        stroke="oklch(var(--accent))"
        strokeWidth="1.5"
        fill="oklch(var(--accent))"
      />
      {/* Inner subtle highlight ring */}
      <circle
        cx="24"
        cy="24"
        r="20"
        stroke="oklch(var(--accent-foreground) / 0.2)"
        strokeWidth="0.75"
        fill="none"
      />
      {/* DW monogram text */}
      <text
        x="24"
        y="30"
        textAnchor="middle"
        fontFamily="Space Grotesk, system-ui, sans-serif"
        fontWeight="800"
        fontSize="16"
        letterSpacing="-0.5"
        fill="oklch(var(--accent-foreground))"
      >
        DW
      </text>
    </svg>
  );
}

export function Header({
  selectedGender,
  selectedCategory,
  onGenderChange,
  onCategoryChange,
  searchTerm,
  onSearchChange,
}: HeaderProps) {
  const navigate = useNavigate();
  const itemCount = useCartStore((s) => s.totalItems());
  const openCart = useCartStore((s) => s.openCart);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (mobileMenuOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ to: "/" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border shadow-xs">
      {/* Main header row */}
      <div className="flex items-center gap-3 px-4 md:px-6 lg:px-8 h-16">
        {/* Logo mark + wordmark */}
        <Link
          to="/"
          className="shrink-0 flex items-center gap-2.5 mr-2 md:mr-6 hover:opacity-90 transition-opacity duration-200"
          data-ocid="nav-logo"
          aria-label="Dammy's Wardrobe — go to homepage"
        >
          {/* DW circular badge */}
          <span className="shrink-0 drop-shadow-sm" data-ocid="nav-logo-badge">
            <DWMonogram size={40} />
          </span>

          {/* Wordmark — hidden on very small screens, shown from sm up */}
          <span className="hidden sm:flex flex-col leading-none">
            <span className="font-display text-[15px] font-bold tracking-tight text-foreground">
              Dammy's
            </span>
            <span className="font-display text-[15px] font-bold tracking-tight text-accent">
              Wardrobe
            </span>
          </span>
        </Link>

        {/* Desktop search */}
        <form
          onSubmit={handleSearchSubmit}
          className="hidden md:flex flex-1 max-w-xl relative"
        >
          <Search
            className={cn(
              "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors duration-200",
              searchFocused ? "text-accent" : "text-muted-foreground",
            )}
          />
          <Input
            ref={searchRef}
            type="search"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className="pl-9 pr-4 bg-secondary border-border focus-visible:ring-accent/50 rounded-full text-sm"
            data-ocid="search-input"
          />
        </form>

        <div className="flex-1 md:hidden" />

        {/* Cart button */}
        <Button
          variant="ghost"
          size="icon"
          className="relative hover:text-accent transition-colors duration-200"
          onClick={openCart}
          aria-label="Open cart"
          data-ocid="cart-trigger"
        >
          <ShoppingBag className="w-5 h-5" />
          {itemCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center leading-none">
              {itemCount > 99 ? "99+" : itemCount}
            </span>
          )}
        </Button>

        {/* Mobile menu toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden hover:text-accent transition-colors duration-200"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          data-ocid="mobile-menu-toggle"
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </Button>
      </div>

      {/* Filter bar — desktop */}
      <div className="hidden md:flex items-center gap-6 px-6 lg:px-8 h-11 border-t border-border bg-background/80 backdrop-blur-sm overflow-x-auto">
        {/* Gender filters */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-display font-semibold uppercase tracking-widest text-muted-foreground">
            Gender
          </span>
          <div className="flex items-center gap-1">
            {GENDER_FILTERS.map((f) => (
              <button
                type="button"
                key={f.value}
                onClick={() => onGenderChange(f.value)}
                data-ocid={`gender-filter-${f.value}`}
                className={cn(
                  "px-3 py-1 rounded-full text-xs font-semibold transition-smooth",
                  selectedGender === f.value
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="w-px h-5 bg-border shrink-0" />

        {/* Category filters */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-display font-semibold uppercase tracking-widest text-muted-foreground">
            Category
          </span>
          <div className="flex items-center gap-1">
            {CATEGORY_FILTERS.map((f) => (
              <button
                type="button"
                key={f.value}
                onClick={() => onCategoryChange(f.value)}
                data-ocid={`category-filter-${f.value}`}
                className={cn(
                  "px-3 py-1 rounded-full text-xs font-semibold transition-smooth",
                  selectedCategory === f.value
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-card border-b border-border shadow-lg z-50 p-4 space-y-4">
          {/* Mobile search */}
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-9 bg-secondary border-border focus-visible:ring-accent/50 rounded-full text-sm"
              data-ocid="search-input-mobile"
            />
          </form>

          {/* Mobile gender filters */}
          <div>
            <p className="text-xs font-display font-semibold uppercase tracking-widest text-muted-foreground mb-2">
              Gender
            </p>
            <div className="flex flex-wrap gap-2">
              {GENDER_FILTERS.map((f) => (
                <button
                  type="button"
                  key={f.value}
                  onClick={() => {
                    onGenderChange(f.value);
                    setMobileMenuOpen(false);
                  }}
                  data-ocid={`gender-filter-mobile-${f.value}`}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-semibold transition-smooth",
                    selectedGender === f.value
                      ? "bg-accent text-accent-foreground"
                      : "bg-secondary text-muted-foreground",
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile category filters */}
          <div>
            <p className="text-xs font-display font-semibold uppercase tracking-widest text-muted-foreground mb-2">
              Category
            </p>
            <div className="flex flex-wrap gap-2">
              {CATEGORY_FILTERS.map((f) => (
                <button
                  type="button"
                  key={f.value}
                  onClick={() => {
                    onCategoryChange(f.value);
                    setMobileMenuOpen(false);
                  }}
                  data-ocid={`category-filter-mobile-${f.value}`}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-semibold transition-smooth",
                    selectedCategory === f.value
                      ? "bg-accent text-accent-foreground"
                      : "bg-secondary text-muted-foreground",
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
