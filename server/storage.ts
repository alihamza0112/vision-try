import { type Product, type InsertProduct, type CartItem, type InsertCartItem } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Product operations
  getAllProducts(): Promise<Product[]>;
  getProductById(id: string): Promise<Product | undefined>;
  getProductsByFilters(filters: {
    styles?: string[];
    materials?: string[];
    colors?: string[];
    minPrice?: number;
    maxPrice?: number;
  }): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;

  // Cart operations
  getCartItems(): Promise<CartItem[]>;
  addCartItem(item: InsertCartItem): Promise<CartItem>;
  updateCartItemQuantity(id: string, quantity: number): Promise<CartItem | undefined>;
  removeCartItem(id: string): Promise<boolean>;
  clearCart(): Promise<void>;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private cart: Map<string, CartItem>;

  constructor() {
    this.products = new Map();
    this.cart = new Map();
    this.seedProducts();
  }

  private seedProducts() {
    const seedData: InsertProduct[] = [
      {
        name: "Classic Aviator",
        price: "149.99",
        description: "Timeless aviator design with gold metal frames and premium lenses",
        category: "Bestseller",
        style: "aviator",
        material: "metal",
        color: "gold",
        frameWidth: 145,
        lensWidth: 58,
        bridgeWidth: 14,
        templeLength: 140,
        image: "/api/images/aviator.png",
      },
      {
        name: "Modern Wayfarer",
        price: "129.99",
        description: "Contemporary wayfarer style in durable black acetate",
        category: "Trending",
        style: "wayfarer",
        material: "acetate",
        color: "black",
        frameWidth: 142,
        lensWidth: 52,
        bridgeWidth: 20,
        templeLength: 145,
        image: "/api/images/wayfarer.png",
      },
      {
        name: "Vintage Round",
        price: "139.99",
        description: "Retro-inspired round frames in classic tortoiseshell",
        category: "New",
        style: "round",
        material: "acetate",
        color: "tortoiseshell",
        frameWidth: 138,
        lensWidth: 48,
        bridgeWidth: 22,
        templeLength: 142,
        image: "/api/images/round.png",
      },
      {
        name: "Elegant Cat-Eye",
        price: "159.99",
        description: "Sophisticated cat-eye frames with upswept corners",
        category: "Premium",
        style: "cat-eye",
        material: "acetate",
        color: "red",
        frameWidth: 140,
        lensWidth: 54,
        bridgeWidth: 18,
        templeLength: 140,
        image: "/api/images/cat-eye.png",
      },
      {
        name: "Slim Rectangle",
        price: "169.99",
        description: "Minimalist rectangular titanium frames for a modern look",
        category: "New",
        style: "rectangle",
        material: "titanium",
        color: "silver",
        frameWidth: 135,
        lensWidth: 51,
        bridgeWidth: 19,
        templeLength: 138,
        image: "/api/images/rectangle.png",
      },
      {
        name: "Sport Sunglasses",
        price: "189.99",
        description: "Performance sunglasses with mirrored lenses",
        category: "Bestseller",
        style: "aviator",
        material: "metal",
        color: "black",
        frameWidth: 148,
        lensWidth: 60,
        bridgeWidth: 15,
        templeLength: 145,
        image: "/api/images/sunglasses.png",
      },
      {
        name: "Executive Wayfarer",
        price: "179.99",
        description: "Premium wayfarer in sophisticated tortoiseshell acetate",
        category: "Premium",
        style: "wayfarer",
        material: "acetate",
        color: "tortoiseshell",
        frameWidth: 143,
        lensWidth: 53,
        bridgeWidth: 20,
        templeLength: 145,
        image: "/api/images/wayfarer.png",
      },
      {
        name: "Artist Round",
        price: "149.99",
        description: "Bold round frames perfect for creative expression",
        category: "Trending",
        style: "round",
        material: "metal",
        color: "gold",
        frameWidth: 140,
        lensWidth: 50,
        bridgeWidth: 21,
        templeLength: 140,
        image: "/api/images/round.png",
      },
    ];

    seedData.forEach(data => {
      const id = randomUUID();
      const product: Product = {
        ...data,
        id,
        description: data.description ?? null,
        frameWidth: data.frameWidth ?? null,
        lensWidth: data.lensWidth ?? null,
        bridgeWidth: data.bridgeWidth ?? null,
        templeLength: data.templeLength ?? null,
      };
      this.products.set(id, product);
    });
  }

  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProductById(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByFilters(filters: {
    styles?: string[];
    materials?: string[];
    colors?: string[];
    minPrice?: number;
    maxPrice?: number;
  }): Promise<Product[]> {
    let products = Array.from(this.products.values());

    if (filters.styles && filters.styles.length > 0) {
      products = products.filter(p => filters.styles!.includes(p.style));
    }

    if (filters.materials && filters.materials.length > 0) {
      products = products.filter(p => filters.materials!.includes(p.material));
    }

    if (filters.colors && filters.colors.length > 0) {
      products = products.filter(p => filters.colors!.includes(p.color));
    }

    if (filters.minPrice !== undefined) {
      products = products.filter(p => parseFloat(p.price) >= filters.minPrice!);
    }

    if (filters.maxPrice !== undefined) {
      products = products.filter(p => parseFloat(p.price) <= filters.maxPrice!);
    }

    return products;
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = {
      ...insertProduct,
      id,
      description: insertProduct.description ?? null,
      frameWidth: insertProduct.frameWidth ?? null,
      lensWidth: insertProduct.lensWidth ?? null,
      bridgeWidth: insertProduct.bridgeWidth ?? null,
      templeLength: insertProduct.templeLength ?? null,
    };
    this.products.set(id, product);
    return product;
  }

  async getCartItems(): Promise<CartItem[]> {
    return Array.from(this.cart.values());
  }

  async addCartItem(item: InsertCartItem): Promise<CartItem> {
    const existing = Array.from(this.cart.values()).find(
      ci => ci.productId === item.productId
    );

    if (existing) {
      existing.quantity += item.quantity ?? 1;
      this.cart.set(existing.id, existing);
      return existing;
    }

    const id = randomUUID();
    const cartItem: CartItem = {
      id,
      productId: item.productId,
      quantity: item.quantity ?? 1,
    };
    this.cart.set(id, cartItem);
    return cartItem;
  }

  async updateCartItemQuantity(id: string, quantity: number): Promise<CartItem | undefined> {
    const item = this.cart.get(id);
    if (!item) return undefined;

    item.quantity = quantity;
    this.cart.set(id, item);
    return item;
  }

  async removeCartItem(id: string): Promise<boolean> {
    return this.cart.delete(id);
  }

  async clearCart(): Promise<void> {
    this.cart.clear();
  }
}

export const storage = new MemStorage();
