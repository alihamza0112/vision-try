import Hero from '../Hero';

export default function HeroExample() {
  return (
    <Hero
      onTryOnClick={() => console.log('Try-on clicked')}
      onShopClick={() => console.log('Shop clicked')}
    />
  );
}
