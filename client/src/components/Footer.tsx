import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Mail, Facebook, Instagram, Twitter } from "lucide-react";
import { SiYoutube } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="bg-sidebar text-sidebar-foreground">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="font-heading font-bold text-xl mb-4" data-testid="text-footer-brand">
              VisionTry
            </h3>
            <p className="text-sm text-sidebar-foreground/80 mb-4" data-testid="text-footer-tagline">
              Premium eyewear with advanced virtual try-on technology. Find your perfect frames today.
            </p>
            <div className="flex gap-3">
              <Button size="icon" variant="ghost" className="text-sidebar-foreground hover:text-primary" data-testid="button-social-facebook">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" className="text-sidebar-foreground hover:text-primary" data-testid="button-social-instagram">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" className="text-sidebar-foreground hover:text-primary" data-testid="button-social-twitter">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" className="text-sidebar-foreground hover:text-primary" data-testid="button-social-youtube">
                <SiYoutube className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm mb-4" data-testid="text-footer-shop">
              Shop
            </h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-sidebar-foreground/80 hover:text-sidebar-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md inline-block" data-testid="link-eyeglasses">Eyeglasses</a></li>
              <li><a href="#" className="text-sidebar-foreground/80 hover:text-sidebar-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md inline-block" data-testid="link-sunglasses">Sunglasses</a></li>
              <li><a href="#" className="text-sidebar-foreground/80 hover:text-sidebar-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md inline-block" data-testid="link-blue-light">Blue Light Glasses</a></li>
              <li><a href="#" className="text-sidebar-foreground/80 hover:text-sidebar-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md inline-block" data-testid="link-prescription">Prescription Lenses</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm mb-4" data-testid="text-footer-support">
              Customer Service
            </h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-sidebar-foreground/80 hover:text-sidebar-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md inline-block" data-testid="link-contact">Contact Us</a></li>
              <li><a href="#" className="text-sidebar-foreground/80 hover:text-sidebar-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md inline-block" data-testid="link-shipping">Shipping & Returns</a></li>
              <li><a href="#" className="text-sidebar-foreground/80 hover:text-sidebar-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md inline-block" data-testid="link-faq">FAQ</a></li>
              <li><a href="#" className="text-sidebar-foreground/80 hover:text-sidebar-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md inline-block" data-testid="link-size-guide">Size Guide</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm mb-4" data-testid="text-footer-newsletter">
              Newsletter
            </h4>
            <p className="text-sm text-sidebar-foreground/80 mb-4" data-testid="text-newsletter-desc">
              Get exclusive offers and new arrivals delivered to your inbox.
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-sidebar-accent text-sidebar-accent-foreground border-sidebar-border"
                data-testid="input-newsletter"
              />
              <Button variant="default" size="icon" data-testid="button-subscribe">
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-sidebar-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-sidebar-foreground/70">
            <p data-testid="text-copyright">
              © 2024 VisionTry. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-sidebar-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md" data-testid="link-privacy">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-sidebar-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md" data-testid="link-terms">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
