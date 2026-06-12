import { Plus, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export const WalletCard = ({ product, className }: ProductCardProps) => {
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
  };

  return (
    <Link to={`/products/${product.id}`} className={cn("wallet-card group block", className)}>
      {/* Stacked Cards Effect */}
      <div className="relative">
        {/* Background Card */}
        <div className="absolute inset-x-2 -bottom-2 h-full rounded-xl bg-secondary opacity-60" />
        
        {/* Main Image Card */}
        <div className="wallet-image relative aspect-[3/4] overflow-hidden rounded-xl bg-card shadow-card">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
          
          {/* Overlay on Hover */}
          <div className="absolute inset-0 flex items-end bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <button
              onClick={handleAddToCart}
              className="m-4 flex w-full items-center justify-center gap-2 rounded-lg bg-primary-foreground py-3 font-medium text-primary transition-transform active:scale-95"
            >
              <ShoppingBag className="h-4 w-4" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mt-4 px-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="flex-1 truncate font-display text-base font-medium md:text-lg">
            {product.name}
          </h3>
          <span className="shrink-0 font-semibold text-accent">
            ${product.price.toLocaleString()}
          </span>
        </div>
        <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">
          {product.description}
        </p>
      </div>
    </Link>
  );
};
