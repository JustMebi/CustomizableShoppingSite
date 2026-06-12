import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, ArrowRight, Package } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { CartItem } from "@/components/CartItem";
import { toast } from "sonner";

const Cart = () => {
  const { state, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock order placement
    toast.success("Order placed successfully!", {
      description: "Thank you for your order. This is a demo - no actual payment was processed.",
    });
    
    clearCart();
    setIsCheckingOut(false);
    setFormData({ name: "", email: "", address: "", city: "", zip: "" });
  };

  if (state.items.length === 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center py-20">
        <div className="text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-secondary">
            <ShoppingBag className="h-10 w-10 text-muted-foreground" />
          </div>
          <h1 className="font-display text-2xl font-medium md:text-3xl">
            Your cart is empty
          </h1>
          <p className="mt-3 text-muted-foreground">
            Looks like you haven't added anything yet.
          </p>
          <Link
            to="/products"
            className="btn-shine mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-medium text-primary-foreground transition-all hover:shadow-elevated"
          >
            Start Shopping
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 md:py-12">
      <div className="container">
        <h1 className="mb-8 font-display text-3xl font-medium md:text-4xl">
          Shopping Cart
        </h1>

        <div className="grid gap-12 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="divide-y divide-border">
              {state.items.map((item) => (
                <CartItem key={item.product.id} item={item} />
              ))}
            </div>

            <button
              onClick={clearCart}
              className="mt-6 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              Clear cart
            </button>
          </div>

          {/* Order Summary */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-xl border border-border bg-card p-6">
              <h2 className="font-display text-xl font-medium">Order Summary</h2>

              <div className="mt-6 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${state.total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-accent">Free</span>
                </div>
                <div className="border-t border-border pt-4">
                  <div className="flex justify-between font-semibold">
                    <span>Total</span>
                    <span>${state.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {!isCheckingOut ? (
                <button
                  onClick={() => setIsCheckingOut(true)}
                  className="btn-shine mt-6 w-full rounded-full bg-accent py-4 font-medium text-accent-foreground transition-all hover:shadow-glow"
                >
                  Proceed to Checkout
                </button>
              ) : (
                <form onSubmit={handlePlaceOrder} className="mt-6 space-y-4">
                  <div className="space-y-4">
                    <input
                      type="text"
                      name="name"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    <input
                      type="text"
                      name="address"
                      placeholder="Street Address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        name="city"
                        placeholder="City"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                        className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                      <input
                        type="text"
                        name="zip"
                        placeholder="ZIP Code"
                        value={formData.zip}
                        onChange={handleInputChange}
                        required
                        className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn-shine flex w-full items-center justify-center gap-2 rounded-full bg-accent py-4 font-medium text-accent-foreground transition-all hover:shadow-glow"
                  >
                    <Package className="h-4 w-4" />
                    Place Order
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsCheckingOut(false)}
                    className="w-full text-center text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
                  >
                    Back to cart
                  </button>
                </form>
              )}

              <p className="mt-4 text-center text-xs text-muted-foreground">
                Demo mode — no actual payment processed
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
