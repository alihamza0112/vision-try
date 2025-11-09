import { ShoppingCart, Eye, Search, Menu, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";
import { useTheme } from "@/components/theme-provider";

interface HeaderProps {
  cartItemCount?: number;
  onCartClick?: () => void;
  onTryOnClick?: () => void;
}

export default function Header({ cartItemCount = 0, onCartClick, onTryOnClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/95 backdrop-blur-md border-b' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <button className="text-2xl font-heading font-bold text-foreground" data-testid="link-home">
              VisionTry
            </button>
            
            <nav className="hidden md:flex items-center gap-6">
              <button 
                onClick={() => {
                  const section = document.getElementById('featured-products');
                  section?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-sm font-medium text-foreground hover-elevate active-elevate-2 px-3 py-2 rounded-md transition-colors" 
                data-testid="link-shop"
              >
                Shop
              </button>
              <button 
                onClick={() => {
                  const section = document.getElementById('all-products');
                  section?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-sm font-medium text-foreground hover-elevate active-elevate-2 px-3 py-2 rounded-md transition-colors" 
                data-testid="link-collections"
              >
                Collections
              </button>
              <button 
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-sm font-medium text-foreground hover-elevate active-elevate-2 px-3 py-2 rounded-md transition-colors" 
                data-testid="link-about"
              >
                About
              </button>
            </nav>
          </div>

          <div className="hidden lg:flex items-center gap-3 flex-1 max-w-md mx-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search frames..."
                className="pl-9 bg-background"
                data-testid="input-search"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="default"
              size="default"
              onClick={onTryOnClick}
              className="hidden md:flex items-center gap-2"
              data-testid="button-tryon"
            >
              <Eye className="h-4 w-4" />
              Try On
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleDarkMode}
              data-testid="button-theme-toggle"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={onCartClick}
              data-testid="button-cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartItemCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs" data-testid="badge-cart-count">
                  {cartItemCount}
                </Badge>
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-testid="button-menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <nav className="flex flex-col p-4 gap-2">
            <button 
              onClick={() => {
                const section = document.getElementById('featured-products');
                section?.scrollIntoView({ behavior: 'smooth' });
                setIsMenuOpen(false);
              }}
              className="text-sm font-medium text-foreground hover-elevate active-elevate-2 px-3 py-2 rounded-md text-left" 
              data-testid="link-shop-mobile"
            >
              Shop
            </button>
            <button 
              onClick={() => {
                const section = document.getElementById('all-products');
                section?.scrollIntoView({ behavior: 'smooth' });
                setIsMenuOpen(false);
              }}
              className="text-sm font-medium text-foreground hover-elevate active-elevate-2 px-3 py-2 rounded-md text-left" 
              data-testid="link-collections-mobile"
            >
              Collections
            </button>
            <button 
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setIsMenuOpen(false);
              }}
              className="text-sm font-medium text-foreground hover-elevate active-elevate-2 px-3 py-2 rounded-md text-left" 
              data-testid="link-about-mobile"
            >
              About
            </button>
            <Button
              variant="default"
              size="default"
              onClick={onTryOnClick}
              className="w-full justify-start gap-2 mt-2"
              data-testid="button-tryon-mobile"
            >
              <Eye className="h-4 w-4" />
              Try On Virtual
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
