import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturesSection from "@/components/FeaturesSection";
import CollectionCard from "@/components/CollectionCard";
import ProductCard from "@/components/ProductCard";
import VirtualTryOn from "@/components/VirtualTryOn";
import ShoppingCart, { CartItem } from "@/components/ShoppingCart";
import Footer from "@/components/Footer";
import FilterSidebar from "@/components/FilterSidebar";
import Testimonials from "@/components/Testimonials";
import { Button } from "@/components/ui/button";
import { ArrowRight, SlidersHorizontal } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Product } from "@shared/schema";

import heroImage from "@assets/generated_images/Hero_section_lifestyle_image_2c8abd5c.png";
import aviatorImage from "@assets/generated_images/Aviator_glasses_product_photo_33946bcd.png";
import wayfarerImage from "@assets/generated_images/Wayfarer_glasses_product_photo_7fdebc19.png";
import roundImage from "@assets/generated_images/Round_glasses_product_photo_878abd5b.png";
import catEyeImage from "@assets/generated_images/Cat-eye_glasses_product_photo_bf6626b0.png";
import rectangleImage from "@assets/generated_images/Rectangle_glasses_product_photo_0320157b.png";
import sunglassesImage from "@assets/generated_images/Sunglasses_product_photo_3fe85e2f.png";
import mensBanner from "@assets/generated_images/Men's_collection_banner_4ceb915a.png";
import womensBanner from "@assets/generated_images/Women's_collection_banner_0cd25485.png";

//todo: remove mock functionality - Image mapping for products
const imageMap: Record<string, string> = {
  "/api/images/aviator.png": aviatorImage,
  "/api/images/wayfarer.png": wayfarerImage,
  "/api/images/round.png": roundImage,
  "/api/images/cat-eye.png": catEyeImage,
  "/api/images/rectangle.png": rectangleImage,
  "/api/images/sunglasses.png": sunglassesImage,
};

export default function Home() {
  const [isTryOnOpen, setIsTryOnOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string>("");
  const [filters, setFilters] = useState<any>({});

  // Fetch products
  const { data: products = [], isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  // Fetch cart
  const { data: cartData = [] } = useQuery<any[]>({
    queryKey: ["/api/cart"],
  });

  // Transform cart data
  const cartItems: CartItem[] = cartData
    .filter(item => item.product)
    .map(item => ({
      id: item.id,
      name: item.product.name,
      price: parseFloat(item.product.price),
      quantity: item.quantity,
      image: imageMap[item.product.image] || aviatorImage,
    }));

  // Add to cart mutation
  const addToCartMutation = useMutation({
    mutationFn: async (productId: string) => {
      const response = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity: 1 }),
      });
      if (!response.ok) throw new Error("Failed to add to cart");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    },
  });

  // Update cart quantity mutation
  const updateQuantityMutation = useMutation({
    mutationFn: async ({ id, quantity }: { id: string; quantity: number }) => {
      const response = await fetch(`/api/cart/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity }),
      });
      if (!response.ok) throw new Error("Failed to update quantity");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    },
  });

  // Remove from cart mutation
  const removeFromCartMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/cart/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to remove from cart");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    },
  });

  const collections = [
    {
      title: "Men's Collection",
      description: "Sophisticated styles for the modern gentleman",
      itemCount: 245,
      image: mensBanner,
    },
    {
      title: "Women's Collection",
      description: "Elegant frames for every occasion",
      itemCount: 312,
      image: womensBanner,
    },
  ];

  const handleTryOn = (productId: string) => {
    const product = products.find(p => p.id === productId);
    setSelectedProduct(product?.name || "");
    setIsTryOnOpen(true);
  };

  const handleAddToCart = (productId: string) => {
    addToCartMutation.mutate(productId);
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    updateQuantityMutation.mutate({ id, quantity });
  };

  const handleRemoveItem = (id: string) => {
    removeFromCartMutation.mutate(id);
  };

  // Map products with images
  const productsWithImages = products.map(product => ({
    ...product,
    image: imageMap[product.image] || aviatorImage,
  }));

  // Featured products (first 6)
  const featuredProducts = productsWithImages.slice(0, 6);

  return (
    <div className="min-h-screen bg-background">
      <Header
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
        onTryOnClick={() => setIsTryOnOpen(true)}
      />

      <Hero
        onTryOnClick={() => setIsTryOnOpen(true)}
        onShopClick={() => {
          const shopSection = document.getElementById('featured-products');
          shopSection?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <FeaturesSection />

      <section className="py-20" id="featured-products">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4" data-testid="text-featured-title">
              Featured Frames
            </h2>
            <p className="font-body text-muted-foreground max-w-2xl mx-auto" data-testid="text-featured-subtitle">
              Discover our most popular eyewear styles, handpicked for quality and design excellence
            </p>
          </div>

          {productsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="aspect-square bg-muted animate-pulse rounded-md" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {featuredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={parseFloat(product.price)}
                  image={product.image}
                  category={product.category}
                  color={product.color}
                  material={product.material}
                  onTryOn={handleTryOn}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}

          <div className="text-center">
            <Button
              size="lg"
              variant="outline"
              className="gap-2"
              data-testid="button-view-all"
              onClick={() => {
                const allProductsSection = document.getElementById('all-products');
                allProductsSection?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted" id="all-products">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-heading font-bold text-3xl" data-testid="text-all-products-title">
              All Products
            </h2>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="gap-2 lg:hidden" data-testid="button-mobile-filters">
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <FilterSidebar onFilterChange={setFilters} />
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <div className="flex gap-8">
            <div className="hidden lg:block w-64 flex-shrink-0">
              <FilterSidebar onFilterChange={setFilters} />
            </div>

            <div className="flex-1">
              {productsLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                    <div key={i} className="aspect-square bg-card animate-pulse rounded-md" />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {productsWithImages.map(product => (
                    <ProductCard
                      key={product.id}
                      id={product.id}
                      name={product.name}
                      price={parseFloat(product.price)}
                      image={product.image}
                      category={product.category}
                      color={product.color}
                      material={product.material}
                      onTryOn={handleTryOn}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4" data-testid="text-collections-title">
              Explore Collections
            </h2>
            <p className="font-body text-muted-foreground max-w-2xl mx-auto" data-testid="text-collections-subtitle">
              Curated selections designed for every style and occasion
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {collections.map(collection => (
              <CollectionCard
                key={collection.title}
                {...collection}
                onExplore={() => console.log(`Explore ${collection.title}`)}
              />
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      <Footer />

      <VirtualTryOn
        open={isTryOnOpen}
        onClose={() => setIsTryOnOpen(false)}
        productName={selectedProduct}
      />

      <ShoppingCart
        open={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemove={handleRemoveItem}
        onCheckout={() => console.log('Checkout clicked')}
      />
    </div>
  );
}
