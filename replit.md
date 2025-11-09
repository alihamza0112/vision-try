# VisionTry - Virtual Eyewear Try-On Platform

## Overview

VisionTry is a premium e-commerce platform for virtual eyewear try-on, allowing users to browse and virtually try on glasses using AR technology. The platform features a curated collection of eyewear products with filtering capabilities, shopping cart functionality, and an immersive virtual try-on experience. The design draws inspiration from premium eyewear brands like Warby Parker and Ray-Ban, emphasizing large high-quality product photography and sophisticated user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool and development server.

**Routing**: wouter for lightweight client-side routing with a simple Switch/Route pattern.

**State Management**: 
- TanStack React Query for server state management, API caching, and data fetching
- React hooks (useState, useEffect) for local component state
- Custom hooks for reusable logic (use-mobile, use-toast)

**UI Framework**: shadcn/ui component library built on Radix UI primitives with Tailwind CSS for styling. Uses the "new-york" style variant with neutral base colors and CSS variables for theming.

**Design System**:
- Typography: Poppins for headings/UI, Open Sans for body text
- Color scheme: Customizable via CSS variables with light/dark mode support
- Spacing: Tailwind's standardized spacing scale (3, 4, 6, 8, 12, 16, 20 units)
- Components follow a card-based layout with hover effects and elevation shadows

**Key Features**:
- Virtual try-on modal with webcam integration placeholder
- Product filtering by style, material, color, and price range
- Shopping cart with quantity management
- Responsive grid layouts (4-column desktop, 2-column tablet, 1-column mobile)
- Image asset management through Vite aliases

### Backend Architecture

**Runtime**: Node.js with Express server framework using TypeScript and ES modules.

**API Design**: RESTful API endpoints following a resource-based structure:
- GET /api/products - List all products
- GET /api/products/:id - Get single product
- POST /api/products/filter - Filter products by criteria
- Shopping cart CRUD operations

**Data Validation**: Zod schemas for runtime type checking and validation of incoming requests and responses.

**Storage Pattern**: IStorage interface abstraction allowing for different storage implementations:
- Current: In-memory storage (MemStorage) with seeded product data
- Designed for easy migration to database-backed storage

**Development Setup**: 
- Vite middleware integration for HMR in development
- Request/response logging middleware
- Custom error handling and JSON response capture

### Data Layer

**ORM**: Drizzle ORM configured for PostgreSQL with type-safe queries and schema definitions.

**Database Schema**:
- `products` table: Core product information including name, price, description, category, style attributes (material, color), measurements (frame width, lens width, bridge width, temple length), and image URL
- `cart_items` table: Shopping cart persistence with product references and quantities
- Both tables use UUID primary keys with database-generated defaults

**Type Safety**: Full type inference from database schema to TypeScript using Drizzle's type system and zod validation schemas generated from table definitions.

**Migration Strategy**: Drizzle Kit for schema migrations with push-based deployment to database.

## External Dependencies

### Core Framework Dependencies
- **React 18** with React DOM for UI rendering
- **TypeScript** for type safety across the stack
- **Vite** for fast development and optimized production builds
- **Express** for HTTP server and routing
- **wouter** for client-side routing

### Database & ORM
- **Drizzle ORM** (v0.39.1) with drizzle-zod for schema validation
- **@neondatabase/serverless** (v0.10.4) for PostgreSQL database connection
- **PostgreSQL** as the target database (configured via DATABASE_URL environment variable)

### UI Component Libraries
- **shadcn/ui** components based on Radix UI primitives (@radix-ui/* packages)
- **Tailwind CSS** with PostCSS and Autoprefixer for styling
- **class-variance-authority** for component variant styling
- **lucide-react** and **react-icons** for iconography
- **embla-carousel-react** for carousel functionality

### Data Fetching & Forms
- **TanStack React Query** (v5.60.5) for server state management
- **React Hook Form** with **@hookform/resolvers** for form handling
- **Zod** for schema validation

### Development Tools
- **tsx** for running TypeScript in Node.js during development
- **esbuild** for production server bundling
- **@replit/vite-plugin-* ** suite for Replit-specific development features (runtime errors, cartographer, dev banner)

### Styling Utilities
- **clsx** and **tailwind-merge** for conditional class name composition
- **date-fns** for date formatting and manipulation
- **cmdk** for command palette functionality

### Session Management
- **connect-pg-simple** for PostgreSQL-backed session storage (though session implementation not visible in current routes)

### Notes on Database
The application is configured to use PostgreSQL through Drizzle ORM. While the current implementation uses in-memory storage (MemStorage class), the schema and configuration are ready for PostgreSQL deployment. The storage layer uses an interface pattern (IStorage) making it straightforward to swap implementations without changing route handlers.