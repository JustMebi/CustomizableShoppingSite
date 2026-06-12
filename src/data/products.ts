export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  featured?: boolean;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
}

export const categories: Category[] = [
  {
    id: "furniture",
    name: "Furniture",
    description: "Timeless pieces for modern living",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    productCount: 12,
  },
  {
    id: "lighting",
    name: "Lighting",
    description: "Illuminate your space with elegance",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80",
    productCount: 8,
  },
  {
    id: "decor",
    name: "Home Decor",
    description: "Curated accents for every room",
    image: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=800&q=80",
    productCount: 15,
  },
  {
    id: "textiles",
    name: "Textiles",
    description: "Luxurious fabrics and soft touches",
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80",
    productCount: 10,
  },
  {
    id: "outdoor",
    name: "Outdoor",
    description: "Extend your living space outside",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80",
    productCount: 6,
  },
  {
    id: "kitchen",
    name: "Kitchen",
    description: "Essentials for culinary excellence",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
    productCount: 9,
  },
];

export const products: Product[] = [
  // Furniture
  {
    id: "1",
    name: "Artisan Lounge Chair",
    price: 1299,
    description: "Handcrafted comfort with premium leather upholstery",
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80",
    category: "furniture",
    featured: true,
  },
  {
    id: "2",
    name: "Scandinavian Coffee Table",
    price: 649,
    description: "Minimalist oak design with clean lines",
    image: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=800&q=80",
    category: "furniture",
  },
  {
    id: "3",
    name: "Modern Sectional Sofa",
    price: 2899,
    description: "Modular design for flexible living spaces",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    category: "furniture",
    featured: true,
  },
  {
    id: "4",
    name: "Walnut Dining Table",
    price: 1899,
    description: "Solid walnut with natural grain patterns",
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80",
    category: "furniture",
  },
  // Lighting
  {
    id: "5",
    name: "Arc Floor Lamp",
    price: 449,
    description: "Statement lighting with brass finish",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80",
    category: "lighting",
    featured: true,
  },
  {
    id: "6",
    name: "Pendant Light Cluster",
    price: 389,
    description: "Three-light arrangement for dining areas",
    image: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=800&q=80",
    category: "lighting",
  },
  {
    id: "7",
    name: "Table Lamp Duo",
    price: 279,
    description: "Matching bedside lamps with linen shades",
    image: "https://images.unsplash.com/photo-1543198126-a8ad8e47fb22?w=800&q=80",
    category: "lighting",
  },
  // Decor
  {
    id: "8",
    name: "Ceramic Vase Set",
    price: 189,
    description: "Handmade vessels in earthy tones",
    image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800&q=80",
    category: "decor",
  },
  {
    id: "9",
    name: "Abstract Wall Art",
    price: 349,
    description: "Original canvas print with gallery frame",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80",
    category: "decor",
    featured: true,
  },
  {
    id: "10",
    name: "Brass Mirror",
    price: 599,
    description: "Statement mirror with antique brass frame",
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=800&q=80",
    category: "decor",
  },
  // Textiles
  {
    id: "11",
    name: "Linen Throw Blanket",
    price: 149,
    description: "Breathable stonewashed linen",
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80",
    category: "textiles",
  },
  {
    id: "12",
    name: "Velvet Cushion Set",
    price: 129,
    description: "Set of three in complementary colors",
    image: "https://images.unsplash.com/photo-1629949009765-40fc74c9ec21?w=800&q=80",
    category: "textiles",
  },
  {
    id: "13",
    name: "Wool Area Rug",
    price: 799,
    description: "Hand-knotted with geometric pattern",
    image: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=800&q=80",
    category: "textiles",
    featured: true,
  },
  // Outdoor
  {
    id: "14",
    name: "Teak Lounge Set",
    price: 1699,
    description: "Weather-resistant outdoor seating",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80",
    category: "outdoor",
  },
  {
    id: "15",
    name: "Garden Planters",
    price: 249,
    description: "Set of three concrete planters",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&q=80",
    category: "outdoor",
  },
  // Kitchen
  {
    id: "16",
    name: "Copper Cookware Set",
    price: 899,
    description: "Professional-grade copper pots and pans",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
    category: "kitchen",
  },
  {
    id: "17",
    name: "Marble Cutting Board",
    price: 89,
    description: "Natural marble with brass handles",
    image: "https://images.unsplash.com/photo-1610725664285-7c57e6eeac3f?w=800&q=80",
    category: "kitchen",
  },
  {
    id: "18",
    name: "Ceramic Dinnerware",
    price: 299,
    description: "12-piece set in matte white",
    image: "https://images.unsplash.com/photo-1603199506016-b9a694b2ede4?w=800&q=80",
    category: "kitchen",
  },
];

export const getProductsByCategory = (categoryId: string): Product[] => {
  return products.filter((product) => product.category === categoryId);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter((product) => product.featured);
};

export const getProductById = (id: string): Product | undefined => {
  return products.find((product) => product.id === id);
};

export const getCategoryById = (id: string): Category | undefined => {
  return categories.find((category) => category.id === id);
};
