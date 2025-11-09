import VirtualTryOn from '../VirtualTryOn';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function VirtualTryOnExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>Open Virtual Try-On</Button>
      <VirtualTryOn
        open={open}
        onClose={() => setOpen(false)}
        productName="Classic Aviator"
      />
    </div>
  );
}
