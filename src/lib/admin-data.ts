import { Product, Category } from "@/types";

// In-memory product store (in production, use a database)
let products: Product[] = [
  {
    id: "1",
    name: "Samsung Galaxy A54 5G - 128GB",
    description: "Experience the future with Samsung Galaxy A54 5G. Featuring a stunning 6.4-inch Super AMOLED display, powerful processor, and pro-grade camera system. Perfect for capturing life's moments in incredible detail.",
    price: 429,
    originalPrice: 499,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop",
    category: "Electronics",
    rating: 4.5,
    reviews: 234,
    inStock: true,
    featured: true,
  },
  {
    id: "2",
    name: "Apple iPhone 14 - 128GB",
    description: "The iPhone 14 brings incredible new features including an upgraded camera system, longer battery life, and the powerful A15 Bionic chip. Experience the best of Apple technology.",
    price: 899,
    originalPrice: 999,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop",
    category: "Electronics",
    rating: 4.8,
    reviews: 456,
    inStock: true,
    featured: true,
  },
  {
    id: "3",
    name: "Nike Air Max 270 - Running Shoes",
    description: "The Nike Air Max 270 delivers visible cushioning and modern style. Featuring the largest Air Max unit yet, these shoes provide exceptional comfort for all-day wear.",
    price: 129,
    originalPrice: 159,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    category: "Sports",
    rating: 4.6,
    reviews: 189,
    inStock: true,
    featured: true,
  },
  {
    id: "4",
    name: "Adidas Originals Hoodie",
    description: "Stay warm and stylish with this classic Adidas hoodie. Made from premium cotton blend, it offers both comfort and durability. Perfect for any casual occasion.",
    price: 59,
    originalPrice: 79,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop",
    category: "Fashion",
    rating: 4.3,
    reviews: 98,
    inStock: true,
  },
  {
    id: "5",
    name: "Dyson V15 Detect Vacuum",
    description: "The most powerful cordless vacuum with laser dust detection. Automatically optimizes suction power based on debris type. Includes LCD screen showing real-time performance.",
    price: 749,
    originalPrice: 899,
    image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=400&h=400&fit=crop",
    category: "Home & Garden",
    rating: 4.9,
    reviews: 167,
    inStock: true,
    featured: true,
  },
  {
    id: "6",
    name: "MacBook Pro 14-inch M3",
    description: "Supercharged by M3 Pro or M3 Max chip. Up to 22 hours of battery life. Liquid Retina XDR display. The most powerful MacBook Pro ever.",
    price: 1999,
    originalPrice: 2199,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop",
    category: "Electronics",
    rating: 4.9,
    reviews: 312,
    inStock: true,
    featured: true,
  },
  {
    id: "7",
    name: "Sony WH-1000XM5 Headphones",
    description: "Industry-leading noise cancellation with Auto NC Optimizer. Exceptional sound quality and crystal-clear hands-free calling. Up to 30-hour battery life.",
    price: 349,
    originalPrice: 429,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop",
    category: "Electronics",
    rating: 4.7,
    reviews: 278,
    inStock: true,
  },
  {
    id: "8",
    name: "LG 55-inch OLED TV",
    description: "Self-lit OLED pixels for perfect blacks and infinite contrast. α9 AI Processor 4K for stunning picture quality. Dolby Vision IQ and Dolby Atmos for immersive entertainment.",
    price: 1299,
    originalPrice: 1599,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop",
    category: "Electronics",
    rating: 4.8,
    reviews: 145,
    inStock: true,
    featured: true,
  },
  {
    id: "9",
    name: "Canon EOS R6 Mark II Camera",
    description: "Professional mirrorless camera with 24.2MP full-frame sensor. Blazing fast autofocus, 40fps continuous shooting, and incredible low-light performance.",
    price: 2499,
    originalPrice: 2799,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop",
    category: "Electronics",
    rating: 4.9,
    reviews: 89,
    inStock: true,
  },
  {
    id: "10",
    name: "Gaming Console Pro",
    description: "Next-generation gaming with 4K graphics, 120fps gameplay, and 1TB storage. Includes enhanced controller with haptic feedback. The ultimate gaming experience.",
    price: 599,
    originalPrice: 699,
    image: "https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=400&h=400&fit=crop",
    category: "Electronics",
    rating: 4.8,
    reviews: 534,
    inStock: true,
    featured: true,
  },
  {
    id: "11",
    name: "Designer Handbag - Premium Leather",
    description: "Luxurious genuine leather handbag with gold-tone hardware. Multiple compartments for organization. Perfect for work or special occasions.",
    price: 159,
    originalPrice: 199,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop",
    category: "Fashion",
    rating: 4.4,
    reviews: 76,
    inStock: true,
  },
  {
    id: "12",
    name: "Fitness Smartwatch Pro",
    description: "Advanced fitness tracking with GPS, heart rate monitoring, and SpO2 sensor. 7-day battery life. Water resistant to 50 meters. Track every workout with precision.",
    price: 189,
    originalPrice: 249,
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop",
    category: "Electronics",
    rating: 4.6,
    reviews: 203,
    inStock: true,
  },
];

export const categories: Category[] = [
  { id: "1", name: "Electronics", icon: "📱", count: 245 },
  { id: "2", name: "Fashion", icon: "👕", count: 189 },
  { id: "3", name: "Home & Garden", icon: "🏠", count: 156 },
  { id: "4", name: "Sports", icon: "⚽", count: 98 },
  { id: "5", name: "Beauty", icon: "💄", count: 134 },
  { id: "6", name: "Baby Products", icon: "🍼", count: 87 },
  { id: "7", name: "Automotive", icon: "🚗", count: 76 },
  { id: "8", name: "Books", icon: "📚", count: 203 },
];

// Get all products
export function getProducts(): Product[] {
  return products;
}

// Get single product
export function getProduct(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

// Add product
export function addProduct(product: Omit<Product, "id" | "rating" | "reviews">): Product {
  const newProduct: Product = {
    ...product,
    id: Date.now().toString(),
    rating: 0,
    reviews: 0,
  };
  products.push(newProduct);
  return newProduct;
}

// Update product
export function updateProduct(id: string, updates: Partial<Product>): Product | null {
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return null;
  
  products[index] = { ...products[index], ...updates };
  return products[index];
}

// Delete product
export function deleteProduct(id: string): boolean {
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return false;
  
  products.splice(index, 1);
  return true;
}

// Export for use in other files
export { products };
