import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";
import { products, categories, getProductsByCategory, getCategoryById } from "@/data/products";
import { FloatingCard } from "@/components/products/FloatingCard";
import { BasicListCard } from "@/components/products/BasicListCard";
import { WalletCard } from "@/components/products/WalletCard";
import { ViewToggle, CardView } from "@/components/ViewToggle";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

type SortOption = "featured" | "price-low" | "price-high" | "name";

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [view, setView] = useState<CardView>("wallet");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const categoryFilter = searchParams.get("category") || "all";
  const currentCategory = getCategoryById(categoryFilter);

  const filteredAndSortedProducts = useMemo(() => {
    let result = categoryFilter === "all" 
      ? products 
      : getProductsByCategory(categoryFilter);

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    // Apply sorting
    switch (sortBy) {
      case "price-low":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "name":
        result = [...result].sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        // Featured - keep default order with featured items first
        result = [...result].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
  }, [categoryFilter, searchQuery, sortBy]);

  const handleCategoryChange = (value: string) => {
    if (value === "all") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", value);
    }
    setSearchParams(searchParams);
  };

  const ProductCard = view === "floating" 
    ? FloatingCard 
    : view === "list" 
    ? BasicListCard 
    : WalletCard;

  return (
    <div className="min-h-screen py-8 md:py-12">
      <div className="container">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-3xl font-medium md:text-4xl">
            {currentCategory ? currentCategory.name : "All Products"}
          </h1>
          {currentCategory && (
            <p className="mt-2 text-muted-foreground">
              {currentCategory.description}
            </p>
          )}
        </div>

        {/* Filters Bar */}
        <div className="mb-8 flex flex-col gap-4 rounded-xl border border-border bg-card p-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Search */}
          <div className="relative flex-1 lg:max-w-sm">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-border bg-background py-3 pl-11 pr-4 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Category Filter */}
            <Select value={categoryFilter} onValueChange={handleCategoryChange}>
              <SelectTrigger className="w-[180px]">
                <SlidersHorizontal className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Sort */}
            <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="name">Name</SelectItem>
              </SelectContent>
            </Select>

            {/* View Toggle */}
            <ViewToggle view={view} onViewChange={setView} />
          </div>
        </div>

        {/* Results Count */}
        <p className="mb-6 text-sm text-muted-foreground">
          Showing {filteredAndSortedProducts.length} product
          {filteredAndSortedProducts.length !== 1 ? "s" : ""}
        </p>

        {/* Products Grid */}
        {filteredAndSortedProducts.length > 0 ? (
          <div
            className={cn(
              "grid gap-6",
              view === "list"
                ? "grid-cols-1 lg:grid-cols-2"
                : view === "floating"
                ? "grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3"
                : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            )}
          >
            {filteredAndSortedProducts.map((product, index) => (
              <div
                key={product.id}
                className={`opacity-0 animate-fade-up stagger-${Math.min((index % 6) + 1, 6)}`}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-lg text-muted-foreground">
              No products found matching your criteria.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                handleCategoryChange("all");
              }}
              className="mt-4 text-accent underline underline-offset-4 hover:text-accent/80"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
