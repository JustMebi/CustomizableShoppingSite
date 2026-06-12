import { useState } from "react";
import { User, MapPin, CreditCard, Package, Settings, LogOut, Edit2, Plus, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

// Mock user data
const mockUser = {
  name: "Alex Thompson",
  email: "alex.thompson@email.com",
  phone: "+1 (555) 123-4567",
  avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
};

const mockAddresses = [
  {
    id: "1",
    label: "Home",
    name: "Alex Thompson",
    street: "123 Main Street, Apt 4B",
    city: "New York",
    state: "NY",
    zip: "10001",
    country: "United States",
    isDefault: true,
  },
  {
    id: "2",
    label: "Office",
    name: "Alex Thompson",
    street: "456 Business Ave, Suite 200",
    city: "New York",
    state: "NY",
    zip: "10018",
    country: "United States",
    isDefault: false,
  },
];

const mockPaymentMethods = [
  {
    id: "1",
    type: "visa",
    last4: "4242",
    expiry: "12/25",
    isDefault: true,
  },
  {
    id: "2",
    type: "mastercard",
    last4: "8888",
    expiry: "08/26",
    isDefault: false,
  },
];

const mockOrders = [
  {
    id: "ORD-2024-001",
    date: "2024-01-15",
    status: "Delivered",
    total: 1499,
    items: [
      { name: "Artisan Lounge Chair", quantity: 1, price: 1299 },
      { name: "Linen Throw Blanket", quantity: 1, price: 149 },
    ],
  },
  {
    id: "ORD-2024-002",
    date: "2024-01-28",
    status: "In Transit",
    total: 649,
    items: [
      { name: "Scandinavian Coffee Table", quantity: 1, price: 649 },
    ],
  },
  {
    id: "ORD-2024-003",
    date: "2024-02-05",
    status: "Processing",
    total: 468,
    items: [
      { name: "Ceramic Vase Set", quantity: 1, price: 189 },
      { name: "Table Lamp Duo", quantity: 1, price: 279 },
    ],
  },
];

type Tab = "profile" | "addresses" | "payments" | "orders" | "settings";

const Profile = () => {
  const [activeTab, setActiveTab] = useState<Tab>("profile");
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: mockUser.name,
    email: mockUser.email,
    phone: mockUser.phone,
  });

  const tabs = [
    { id: "profile" as Tab, label: "Profile", icon: User },
    { id: "addresses" as Tab, label: "Addresses", icon: MapPin },
    { id: "payments" as Tab, label: "Payment Methods", icon: CreditCard },
    { id: "orders" as Tab, label: "Order History", icon: Package },
    { id: "settings" as Tab, label: "Settings", icon: Settings },
  ];

  const handleSaveProfile = () => {
    setIsEditing(false);
    toast.success("Profile updated successfully");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Delivered":
        return "bg-green-500/10 text-green-600";
      case "In Transit":
        return "bg-blue-500/10 text-blue-600";
      case "Processing":
        return "bg-amber-500/10 text-amber-600";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen py-8 md:py-12">
      <div className="container">
        <h1 className="mb-8 font-display text-3xl font-semibold">My Account</h1>

        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* Sidebar */}
          <aside className="space-y-2">
            {/* User Card */}
            <div className="mb-6 flex items-center gap-4 rounded-xl bg-card p-4 shadow-card">
              <img
                src={mockUser.avatar}
                alt={mockUser.name}
                className="h-14 w-14 rounded-full object-cover"
              />
              <div className="min-w-0">
                <p className="truncate font-medium">{mockUser.name}</p>
                <p className="truncate text-sm text-muted-foreground">{mockUser.email}</p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition-colors",
                    activeTab === tab.id
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  )}
                >
                  <tab.icon className="h-5 w-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              ))}
              <button
                className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                onClick={() => toast.info("Logout functionality would go here")}
              >
                <LogOut className="h-5 w-5" />
                <span className="font-medium">Log Out</span>
              </button>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="rounded-xl bg-card p-6 shadow-card md:p-8">
            {/* Profile Tab */}
            {activeTab === "profile" && (
              <div className="animate-fade-in">
                <div className="mb-6 flex items-center justify-between">
                  <h2 className="font-display text-xl font-semibold">Personal Information</h2>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsEditing(!isEditing)}
                    className="gap-2"
                  >
                    <Edit2 className="h-4 w-4" />
                    {isEditing ? "Cancel" : "Edit"}
                  </Button>
                </div>

                <div className="grid gap-6">
                  <div className="flex items-center gap-6">
                    <div className="relative">
                      <img
                        src={mockUser.avatar}
                        alt={mockUser.name}
                        className="h-24 w-24 rounded-full object-cover"
                      />
                      {isEditing && (
                        <button className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg">
                          <Edit2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>

                  {isEditing && (
                    <div className="flex gap-4 pt-4">
                      <Button onClick={handleSaveProfile} className="bg-accent text-accent-foreground hover:bg-accent/90">
                        Save Changes
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Addresses Tab */}
            {activeTab === "addresses" && (
              <div className="animate-fade-in">
                <div className="mb-6 flex items-center justify-between">
                  <h2 className="font-display text-xl font-semibold">Saved Addresses</h2>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Address
                  </Button>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {mockAddresses.map((address) => (
                    <div
                      key={address.id}
                      className={cn(
                        "relative rounded-lg border p-4 transition-colors",
                        address.isDefault ? "border-accent bg-accent/5" : "border-border"
                      )}
                    >
                      {address.isDefault && (
                        <span className="absolute right-4 top-4 rounded-full bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground">
                          Default
                        </span>
                      )}
                      <p className="mb-1 font-medium">{address.label}</p>
                      <p className="text-sm text-muted-foreground">{address.name}</p>
                      <p className="text-sm text-muted-foreground">{address.street}</p>
                      <p className="text-sm text-muted-foreground">
                        {address.city}, {address.state} {address.zip}
                      </p>
                      <p className="text-sm text-muted-foreground">{address.country}</p>
                      <div className="mt-4 flex gap-2">
                        <Button variant="ghost" size="sm">Edit</Button>
                        {!address.isDefault && (
                          <Button variant="ghost" size="sm">Set as Default</Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Payments Tab */}
            {activeTab === "payments" && (
              <div className="animate-fade-in">
                <div className="mb-6 flex items-center justify-between">
                  <h2 className="font-display text-xl font-semibold">Payment Methods</h2>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Card
                  </Button>
                </div>

                <div className="grid gap-4">
                  {mockPaymentMethods.map((payment) => (
                    <div
                      key={payment.id}
                      className={cn(
                        "flex items-center justify-between rounded-lg border p-4",
                        payment.isDefault ? "border-accent bg-accent/5" : "border-border"
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-16 items-center justify-center rounded-lg bg-secondary">
                          <span className="text-xs font-bold uppercase">{payment.type}</span>
                        </div>
                        <div>
                          <p className="font-medium">
                            •••• •••• •••• {payment.last4}
                            {payment.isDefault && (
                              <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground">
                                Default
                              </span>
                            )}
                          </p>
                          <p className="text-sm text-muted-foreground">Expires {payment.expiry}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-lg border border-dashed border-border p-6 text-center">
                  <CreditCard className="mx-auto h-8 w-8 text-muted-foreground" />
                  <p className="mt-2 text-sm text-muted-foreground">
                    Your payment information is encrypted and secure
                  </p>
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === "orders" && (
              <div className="animate-fade-in">
                <h2 className="mb-6 font-display text-xl font-semibold">Order History</h2>

                <div className="space-y-4">
                  {mockOrders.map((order) => (
                    <div key={order.id} className="rounded-lg border border-border p-4">
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="font-medium">{order.id}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(order.date).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <span
                            className={cn(
                              "rounded-full px-3 py-1 text-xs font-medium",
                              getStatusColor(order.status)
                            )}
                          >
                            {order.status}
                          </span>
                          <span className="font-semibold">${order.total.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="border-t border-border pt-4">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between py-2">
                            <span className="text-sm">
                              {item.name} × {item.quantity}
                            </span>
                            <span className="text-sm text-muted-foreground">
                              ${item.price.toLocaleString()}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 flex gap-2">
                        <Button variant="outline" size="sm">View Details</Button>
                        {order.status === "Delivered" && (
                          <Button variant="outline" size="sm">Reorder</Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === "settings" && (
              <div className="animate-fade-in">
                <h2 className="mb-6 font-display text-xl font-semibold">Account Settings</h2>

                <div className="space-y-6">
                  <div className="rounded-lg border border-border p-4">
                    <h3 className="mb-2 font-medium">Email Notifications</h3>
                    <p className="mb-4 text-sm text-muted-foreground">
                      Manage your email preferences for orders and promotions
                    </p>
                    <div className="space-y-3">
                      {["Order updates", "Promotional emails", "New arrivals", "Price drop alerts"].map((item) => (
                        <label key={item} className="flex items-center gap-3">
                          <input type="checkbox" defaultChecked className="h-4 w-4 rounded accent-accent" />
                          <span className="text-sm">{item}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-lg border border-border p-4">
                    <h3 className="mb-2 font-medium">Password</h3>
                    <p className="mb-4 text-sm text-muted-foreground">
                      Change your password to keep your account secure
                    </p>
                    <Button variant="outline" size="sm">Change Password</Button>
                  </div>

                  <div className="rounded-lg border border-destructive/50 bg-destructive/5 p-4">
                    <h3 className="mb-2 font-medium text-destructive">Danger Zone</h3>
                    <p className="mb-4 text-sm text-muted-foreground">
                      Permanently delete your account and all associated data
                    </p>
                    <Button variant="destructive" size="sm">Delete Account</Button>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Profile;
