import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Category } from "@/data/products";
import { cn } from "@/lib/utils";

interface CategoryCardProps {
  category: Category;
  className?: string;
  index?: number;
}

export const CategoryCard = ({ category, className, index = 0 }: CategoryCardProps) => {
  return (
    <Link
      to={`/products?category=${category.id}`}
      className={cn(
        "group relative block overflow-hidden rounded-xl bg-card opacity-0 animate-fade-up",
        `stagger-${Math.min(index + 1, 6)}`,
        className
      )}
    >
      {/* Image */}
      <div className="aspect-[4/5] overflow-hidden">
        <img
          src={category.image}
          alt={category.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <span className="mb-2 inline-block text-xs font-medium uppercase tracking-wider text-primary-foreground/70">
          {category.productCount} products
        </span>
        <h3 className="font-display text-2xl font-medium text-primary-foreground md:text-3xl">
          {category.name}
        </h3>
        <p className="mt-2 text-sm text-primary-foreground/80">
          {category.description}
        </p>

        {/* Arrow */}
        <div className="mt-4 flex items-center gap-2 text-sm font-medium text-primary-foreground">
          <span>Explore</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
};
