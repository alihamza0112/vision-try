import ProductCard from '../ProductCard';
import aviatorImage from '@assets/generated_images/Aviator_glasses_product_photo_33946bcd.png';

export default function ProductCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <ProductCard
        id="1"
        name="Classic Aviator"
        price={149.99}
        image={aviatorImage}
        category="Bestseller"
        color="Gold"
        material="Metal"
        onTryOn={(id) => console.log('Try on product:', id)}
        onAddToCart={(id) => console.log('Add to cart:', id)}
      />
    </div>
  );
}
