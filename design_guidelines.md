# Virtual Eyewear Try-On Platform - Design Guidelines

## Design Approach

**Reference-Based Design** drawing from premium eyewear leaders (Warby Parker, Ray-Ban) and sophisticated e-commerce experiences (Apple, Shopify). Focus on large, high-quality product photography, clean layouts, and premium presentation that builds trust in virtual try-on technology.

## Typography System

**Font Families:**
- Primary: Poppins (headings, UI elements, buttons)
- Secondary: Open Sans (body text, product descriptions)

**Hierarchy:**
- Hero Headlines: Poppins Bold, 3.5rem (desktop) / 2rem (mobile)
- Section Headers: Poppins SemiBold, 2.5rem (desktop) / 1.75rem (mobile)
- Product Titles: Poppins Medium, 1.5rem
- Body Text: Open Sans Regular, 1rem, line-height 1.6
- Product Details: Open Sans Regular, 0.875rem
- Button Text: Poppins Medium, 1rem, uppercase tracking

## Layout System

**Spacing Primitives:** Tailwind units of 3, 4, 6, 8, 12, 16, 20 for consistent rhythm
- Section padding: py-16 to py-24 (desktop), py-12 (mobile)
- Card padding: p-6 to p-8
- Element gaps: gap-6 to gap-8 for grids

**Grid Structure:**
- Product grids: 4 columns (desktop), 2 columns (tablet), 1 column (mobile)
- Container max-width: max-w-7xl with px-6 gutters
- Content sections: max-w-6xl for optimal reading

## Core Components

### Navigation
Top-fixed navigation bar with logo left, main menu center (Shop, Try-On, Collections, About), cart/account icons right. Transparent on hero with blur backdrop, solid white on scroll with subtle shadow.

### Hero Section
Full-viewport hero (90vh) featuring immersive product photography of model wearing eyewear with virtual try-on overlay visualization. Overlaid headline "See Yourself in Perfect Frames" with CTA buttons (blurred backgrounds for contrast). Include trust indicators below fold: "500,000+ Happy Customers" with small icons.

### Virtual Try-On Interface
Dedicated full-screen modal with webcam feed centered, frame selection sidebar, real-time face detection overlay. Controls for capture photo, switch frames, adjust fit positioned intuitively. Clean, distraction-free interface emphasizing the try-on experience.

### Product Cards
Large square images (1:1 ratio), product name and price below, quick try-on button overlay on hover. Clean white backgrounds with subtle shadow on hover. Three viewing angles per product accessible via thumbnail dots.

### Product Detail Page
Hero product image gallery (60% width) with zoom capability and 360° rotation. Right sidebar (40%) with product name, price, detailed specifications table (frame width, lens width, bridge, temple length, material), size guide, color swatches, "Try On Virtual" primary CTA, "Add to Cart" secondary button.

### Filtering System
Left sidebar with collapsible sections: Frame Style (visual icons for aviator, wayfarer, round, cat-eye, rectangle), Material (acetate, metal, titanium), Color (visual swatches), Price Range (slider), Brand (checkboxes). Applied filters shown as removable chips above product grid.

### Shopping Cart
Slide-out panel from right with product thumbnails, quantities, remove options. Sticky footer with subtotal and "Checkout" CTA. Empty state with eyewear illustration and "Browse Collections" link.

### Footer
Four-column layout: Company info, Customer Service links, Shop categories, Newsletter signup with email input. Social icons, trust badges (secure payment, free returns), copyright. Background slightly darker than body for visual grounding.

## Images

**Hero Section:** Full-width lifestyle image of diverse model wearing premium frames in natural lighting, looking confident directly at camera. Bright, aspirational aesthetic. Minimum 1920x1080px.

**Product Photography:** Clean white background, multiple angles (front, side, top-down), consistent lighting. High resolution (1200x1200px minimum) for zoom functionality.

**Virtual Try-On Demo:** Screenshot/mockup of webcam interface showing virtual frames on face, positioned on homepage to demonstrate technology credibility.

**Collection Banners:** Lifestyle images for each collection category (Men's, Women's, Sunglasses, Blue Light) showing frames in context. 1600x600px landscape format.

**Trust Indicators:** Small icon graphics for features (Free Shipping, 30-Day Returns, Virtual Try-On, Prescription Lenses).

## Animations

Minimal, performance-focused:
- Product card hover: subtle lift with shadow transition
- Image gallery transitions: smooth fade between angles
- Filter interactions: smooth collapse/expand
- Cart slide-in: eased right-to-left entrance

## Key Design Principles

1. **Photography First:** Large, high-quality product images dominate layouts
2. **Precision & Clarity:** Detailed specifications build confidence in online eyewear purchase
3. **Trust Building:** Emphasize virtual try-on technology, customer reviews, return policies
4. **Premium Feel:** Generous whitespace, sophisticated color palette, refined typography
5. **Mobile Excellence:** Touch-optimized try-on, easy filtering, seamless cart experience