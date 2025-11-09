import { Card } from "@/components/ui/card";
import { Eye, Truck, RotateCcw, Shield } from "lucide-react";

const features = [
  {
    icon: Eye,
    title: "Virtual Try-On",
    description: "See how frames look on you instantly with our advanced AR technology",
    color: "primary"
  },
  {
    icon: Truck,
    title: "Free Shipping",
    description: "Free shipping on all orders over $100 with 2-5 day delivery",
    color: "accent"
  },
  {
    icon: RotateCcw,
    title: "30-Day Returns",
    description: "Not satisfied? Return any frames within 30 days for a full refund",
    color: "primary"
  },
  {
    icon: Shield,
    title: "Warranty Included",
    description: "All frames come with a 1-year warranty against defects",
    color: "accent"
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-24 bg-muted/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl md:text-5xl mb-4 bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text" data-testid="text-features-title">
            Why Choose VisionTry
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed" data-testid="text-features-subtitle">
            We're committed to providing the best online eyewear shopping experience with cutting-edge technology and customer-first policies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const iconColor = feature.color === 'primary' ? 'text-primary' : 'text-accent';
            const bgColor = feature.color === 'primary' ? 'bg-primary/10' : 'bg-accent/10';
            return (
              <Card 
                key={index} 
                className="group p-8 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/20" 
                data-testid={`card-feature-${index}`}
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${bgColor} ${iconColor} mb-6 transition-transform duration-300 group-hover:scale-110`}>
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="font-heading font-bold text-xl mb-3" data-testid={`text-feature-title-${index}`}>
                  {feature.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed" data-testid={`text-feature-desc-${index}`}>
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
