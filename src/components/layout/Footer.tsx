import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="font-display text-2xl font-semibold">
              MAISON
            </Link>
            <p className="mt-4 max-w-sm text-muted-foreground">
              Curating timeless pieces for modern living. Every item is carefully 
              selected to bring beauty and functionality to your home.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 font-medium">Quick Links</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link to="/" className="transition-colors hover:text-foreground">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="transition-colors hover:text-foreground">
                  Shop All
                </Link>
              </li>
              <li>
                <Link to="/cart" className="transition-colors hover:text-foreground">
                  Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="mb-4 font-medium">Categories</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link to="/products?category=furniture" className="transition-colors hover:text-foreground">
                  Furniture
                </Link>
              </li>
              <li>
                <Link to="/products?category=lighting" className="transition-colors hover:text-foreground">
                  Lighting
                </Link>
              </li>
              <li>
                <Link to="/products?category=decor" className="transition-colors hover:text-foreground">
                  Home Decor
                </Link>
              </li>
              <li>
                <Link to="/products?category=textiles" className="transition-colors hover:text-foreground">
                  Textiles
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} MAISON. All rights reserved.</p>
          <p className="mt-2">
            A modular e-commerce template for developer portfolios.
          </p>
        </div>
      </div>
    </footer>
  );
};
