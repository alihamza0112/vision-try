import { Button } from "@/components/ui/button";
import { Eye, ArrowRight, Sparkles, Shield, Zap } from "lucide-react";

interface HeroProps {
  onTryOnClick?: () => void;
  onShopClick?: () => void;
}

export default function Hero({ onTryOnClick, onShopClick }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-background">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, hsl(var(--primary) / 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, hsl(var(--accent) / 0.15) 0%, transparent 50%)'
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-primary">Advanced AR Virtual Try-On Technology</span>
        </div>

        <h1 className="font-heading font-bold text-5xl md:text-7xl lg:text-8xl mb-6 tracking-tight bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent animate-in fade-in slide-in-from-bottom-8 duration-1000" data-testid="text-hero-title">
          See Yourself in
          <br />
          <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Perfect Frames
          </span>
        </h1>

        <p className="font-body text-lg md:text-xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200" data-testid="text-hero-subtitle">
          Experience the future of eyewear shopping with our cutting-edge virtual try-on technology. 
          Find your perfect style from thousands of premium frames in seconds, all from the comfort of your home.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-300">
          <Button
            size="lg"
            variant="default"
            onClick={onTryOnClick}
            className="text-base gap-2 min-w-[220px] h-12 shadow-lg hover:shadow-xl transition-all"
            data-testid="button-hero-tryon"
          >
            <Eye className="h-5 w-5" />
            Start Virtual Try-On
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={onShopClick}
            className="text-base gap-2 min-w-[220px] h-12 shadow-sm hover:shadow-md transition-all"
            data-testid="button-hero-shop"
          >
            Browse Collection
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-20 duration-1000 delay-500">
          <div className="flex flex-col items-center gap-3 p-6 rounded-xl bg-card border border-card-border hover:shadow-lg transition-all">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Eye className="h-6 w-6 text-primary" />
            </div>
            <div className="text-center" data-testid="stat-customers">
              <div className="font-heading font-bold text-3xl md:text-4xl">500K+</div>
              <div className="font-body text-sm text-muted-foreground">Happy Customers</div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-3 p-6 rounded-xl bg-card border border-card-border hover:shadow-lg transition-all">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
              <Shield className="h-6 w-6 text-accent" />
            </div>
            <div className="text-center" data-testid="stat-frames">
              <div className="font-heading font-bold text-3xl md:text-4xl">10K+</div>
              <div className="font-body text-sm text-muted-foreground">Premium Frames</div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-3 p-6 rounded-xl bg-card border border-card-border hover:shadow-lg transition-all">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Zap className="h-6 w-6 text-primary" />
            </div>
            <div className="text-center" data-testid="stat-tryon">
              <div className="font-heading font-bold text-3xl md:text-4xl">2M+</div>
              <div className="font-body text-sm text-muted-foreground">Virtual Try-Ons</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
