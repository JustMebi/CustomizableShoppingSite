import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { categories, getFeaturedProducts } from "@/data/products";
import { CategoryCard } from "@/components/CategoryCard";
import { WalletCard } from "@/components/products/WalletCard";

const Index = () => {
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-warm py-20 md:py-32">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-block text-sm font-medium uppercase tracking-widest text-accent opacity-0 animate-fade-up">
              Curated Living
            </span>
            <h1 className="font-display text-4xl font-medium leading-tight opacity-0 animate-fade-up stagger-1 md:text-6xl lg:text-7xl">
              Design Your <span className="gradient-text">Perfect</span> Space
            </h1>
            <p className="mt-6 text-lg text-muted-foreground opacity-0 animate-fade-up stagger-2 md:text-xl">
              Discover handpicked furniture and décor that transforms houses into homes. 
              Every piece tells a story of craftsmanship and timeless elegance.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 opacity-0 animate-fade-up stagger-3">
              <Link
                to="/products"
                className="btn-shine inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-medium text-primary-foreground transition-all hover:shadow-elevated"
              >
                Shop Collection
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full border border-border px-8 py-4 font-medium transition-colors hover:bg-secondary"
              >
                View All Products
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
      </section>

      {/* Categories Section */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <span className="mb-2 block text-sm font-medium uppercase tracking-widest text-accent">
                Browse
              </span>
              <h2 className="font-display text-3xl font-medium md:text-4xl">
                Shop by Category
              </h2>
            </div>
            <Link
              to="/products"
              className="hidden items-center gap-2 text-sm font-medium transition-colors hover:text-accent md:flex"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => (
              <CategoryCard 
                key={category.id} 
                category={category} 
                index={index}
              />
            ))}
          </div>

          <Link
            to="/products"
            className="mt-8 flex items-center justify-center gap-2 text-sm font-medium transition-colors hover:text-accent md:hidden"
          >
            View All Categories
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="bg-secondary/50 py-20 md:py-32">
        <div className="container">
          <div className="mb-12 text-center">
            <span className="mb-2 block text-sm font-medium uppercase tracking-widest text-accent">
              Curated Selection
            </span>
            <h2 className="font-display text-3xl font-medium md:text-4xl">
              Featured Products
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product, index) => (
              <div 
                key={product.id}
                className={`opacity-0 animate-fade-up stagger-${Math.min(index + 1, 6)}`}
              >
                <WalletCard product={product} />
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/products"
              className="btn-shine inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-medium text-primary-foreground transition-all hover:shadow-elevated"
            >
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="mx-auto max-w-2xl rounded-2xl bg-gradient-dark p-8 text-center md:p-12">
            <h2 className="font-display text-2xl font-medium text-primary-foreground md:text-3xl">
              Stay Inspired
            </h2>
            <p className="mt-4 text-primary-foreground/70">
              Subscribe for exclusive access to new arrivals and design inspiration.
            </p>
            <form className="mt-8 flex flex-col gap-4 sm:flex-row">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-full border-0 bg-primary-foreground/10 px-6 py-4 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <button
                type="submit"
                className="btn-shine rounded-full bg-accent px-8 py-4 font-medium text-accent-foreground transition-all hover:shadow-glow"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
