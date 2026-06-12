import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Plus, Minus, Heart, Share2, Truck, Shield, RotateCcw } from "lucide-react";
import { getProductById, getProductsByCategory, Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { FloatingCard } from "@/components/products/FloatingCard";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

// Mock additional images for products
const getProductImages = (product: Product): string[] => {
  const baseImages = [
    product.image,
    product.image.replace("w=800", "w=801"), // Slight variation for demo
    "https://images.unsplash.com/photo-1618220179428-22790b461013?w=800&q=80",
    "https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=800&q=80",
  ];
  return baseImages;
};

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const product = id ? getProductById(id) : undefined;

  if (!product) {
    return (
      <div className="container py-20 text-center">
        <h1 className="font-display text-2xl">Product not found</h1>
        <Link to="/products" className="mt-4 inline-block text-accent hover:underline">
          Back to shop
        </Link>
      </div>
    );
  }

  const images = getProductImages(product);
  const relatedProducts = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
    toast.success(`Added ${quantity} ${product.name} to cart`);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied to clipboard");
  };

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="container py-4">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Shop
        </Link>
      </div>

      {/* Product Section */}
      <section className="container pb-16">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-2xl bg-secondary">
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="h-full w-full object-cover transition-opacity animate-fade-in"
              />
            </div>
            <div className="grid grid-cols-4 gap-3">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`aspect-square overflow-hidden rounded-lg bg-secondary transition-all ${
                    selectedImage === idx
                      ? "ring-2 ring-accent ring-offset-2 ring-offset-background"
                      : "opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-2">
              <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                {product.category}
              </span>
            </div>
            <h1 className="font-display text-3xl font-semibold md:text-4xl">
              {product.name}
            </h1>
            <p className="mt-4 text-2xl font-semibold">
              ${product.price.toLocaleString()}
            </p>

            <p className="mt-6 leading-relaxed text-muted-foreground">
              {product.description}. Crafted with meticulous attention to detail, this piece 
              combines timeless design with modern functionality. Each item is made from 
              premium materials sourced from sustainable suppliers, ensuring both quality 
              and environmental responsibility.
            </p>

            {/* Quantity & Add to Cart */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex items-center rounded-full border border-border">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="flex h-12 w-12 items-center justify-center rounded-l-full transition-colors hover:bg-secondary"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="flex h-12 w-12 items-center justify-center rounded-r-full transition-colors hover:bg-secondary"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <Button
                onClick={handleAddToCart}
                className="btn-shine h-12 flex-1 rounded-full bg-accent px-8 text-accent-foreground hover:bg-accent/90"
              >
                Add to Cart
              </Button>

              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`flex h-12 w-12 items-center justify-center rounded-full border transition-colors ${
                  isWishlisted
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-border hover:bg-secondary"
                }`}
                aria-label="Add to wishlist"
              >
                <Heart className={`h-5 w-5 ${isWishlisted ? "fill-current" : ""}`} />
              </button>

              <button
                onClick={handleShare}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-border transition-colors hover:bg-secondary"
                aria-label="Share product"
              >
                <Share2 className="h-5 w-5" />
              </button>
            </div>

            {/* Features */}
            <div className="mt-10 grid gap-4 border-t border-border pt-8">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                  <Truck className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium">Free Shipping</p>
                  <p className="text-sm text-muted-foreground">On orders over $100</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                  <Shield className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium">2 Year Warranty</p>
                  <p className="text-sm text-muted-foreground">Full coverage guarantee</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                  <RotateCcw className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium">Easy Returns</p>
                  <p className="text-sm text-muted-foreground">30-day return policy</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-border bg-secondary/30 py-16">
          <div className="container">
            <h2 className="mb-8 font-display text-2xl font-semibold">
              You May Also Like
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((p) => (
                <Link key={p.id} to={`/products/${p.id}`}>
                  <FloatingCard product={p} />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;
