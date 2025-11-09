import ShoppingCart from '../ShoppingCart';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import aviatorImage from '@assets/generated_images/Aviator_glasses_product_photo_33946bcd.png';

export default function ShoppingCartExample() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([
    {
      id: '1',
      name: 'Classic Aviator',
      price: 149.99,
      quantity: 2,
      image: aviatorImage,
    },
    {
      id: '2',
      name: 'Modern Wayfarer',
      price: 129.99,
      quantity: 1,
      image: aviatorImage,
    },
  ]);

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>Open Shopping Cart</Button>
      <ShoppingCart
        open={open}
        onClose={() => setOpen(false)}
        items={items}
        onUpdateQuantity={(id, quantity) => {
          setItems(items.map(item => item.id === id ? { ...item, quantity } : item));
        }}
        onRemove={(id) => {
          setItems(items.filter(item => item.id !== id));
        }}
        onCheckout={() => console.log('Checkout clicked')}
      />
    </div>
  );
}
