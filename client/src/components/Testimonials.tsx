import { Card } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Fashion Blogger",
    content: "VisionTry revolutionized how I shop for glasses! The virtual try-on is incredibly accurate. I found my perfect frames in minutes without leaving home.",
    rating: 5,
    initials: "SJ"
  },
  {
    name: "Michael Chen",
    role: "Software Engineer",
    content: "As someone who wears glasses daily, I'm impressed by the selection and quality. The AR technology is spot-on, and the delivery was super fast!",
    rating: 5,
    initials: "MC"
  },
  {
    name: "Emily Rodriguez",
    role: "Photographer",
    content: "The quality of frames exceeded my expectations. Customer service was excellent, and the 30-day return policy gave me peace of mind. Highly recommend!",
    rating: 5,
    initials: "ER"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl md:text-5xl mb-4 bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text" data-testid="text-testimonials-title">
            What Our Customers Say
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed" data-testid="text-testimonials-subtitle">
            Join thousands of satisfied customers who found their perfect eyewear with VisionTry
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/20 relative"
              data-testid={`card-testimonial-${index}`}
            >
              <Quote className="absolute top-6 right-6 h-8 w-8 text-primary/20" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>

              <p className="font-body text-base text-foreground/90 mb-6 leading-relaxed italic" data-testid={`text-testimonial-content-${index}`}>
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                    {testimonial.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-heading font-bold text-base" data-testid={`text-testimonial-name-${index}`}>
                    {testimonial.name}
                  </div>
                  <div className="font-body text-sm text-muted-foreground" data-testid={`text-testimonial-role-${index}`}>
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
