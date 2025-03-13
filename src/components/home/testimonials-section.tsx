
import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { ChevronRight, ChevronLeft, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "CTO",
    company: "TechCore Inc.",
    content: "Working with 6soft has been transformative for our business. Their software testing team identified critical issues that had been overlooked for months, and their AI solutions have streamlined our operations significantly.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/48.jpg"
  },
  {
    id: 2,
    name: "David Chen",
    role: "Director of Engineering",
    company: "InnovateSoft",
    content: "The AI solution developed by 6soft has increased our efficiency by 40%. Their team's technical knowledge and professionalism exceeded our expectations at every stage of the project.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    id: 3,
    name: "Michelle Kim",
    role: "Product Manager",
    company: "GlobalTech Solutions",
    content: "6soft's attention to detail in software testing is unmatched. They not only identified bugs but also suggested improvements that enhanced our user experience dramatically.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/65.jpg"
  }
];

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  
  const next = () => {
    setCurrent((current + 1) % testimonials.length);
  };
  
  const prev = () => {
    setCurrent((current - 1 + testimonials.length) % testimonials.length);
  };
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);
  
  return (
    <section
      ref={sectionRef}
      className="py-24 bg-accent"
    >
      <div className="container px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span 
            className={cn(
              "inline-block px-3 py-1 text-xs font-medium tracking-wider text-primary bg-primary/10 rounded-full mb-6 transition-all duration-700",
              isVisible ? "opacity-100" : "opacity-0"
            )}
          >
            TESTIMONIALS
          </span>
          <h2 
            className={cn(
              "section-heading mb-6 transition-all duration-700 delay-100",
              isVisible ? "opacity-100" : "opacity-0 translate-y-10"
            )}
          >
            What Our Clients Say
          </h2>
          <p 
            className={cn(
              "section-subheading transition-all duration-700 delay-200",
              isVisible ? "opacity-100" : "opacity-0 translate-y-10"
            )}
          >
            We've helped companies of all sizes achieve their technology goals. Here's what they have to say about working with us.
          </p>
        </div>
        
        <div 
          className={cn(
            "relative max-w-4xl mx-auto transition-all duration-1000 delay-300",
            isVisible ? "opacity-100" : "opacity-0 scale-95"
          )}
        >
          <div className="glass-panel rounded-xl p-8 md:p-10">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="w-24 h-24 rounded-full overflow-hidden shrink-0">
                <img
                  src={testimonials[current].image}
                  alt={testimonials[current].name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              
              <div className="space-y-4 text-center md:text-left">
                <div className="flex justify-center md:justify-start">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                
                <p className="text-lg md:text-xl italic">
                  "{testimonials[current].content}"
                </p>
                
                <div>
                  <div className="font-medium text-foreground">
                    {testimonials[current].name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonials[current].role}, {testimonials[current].company}
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center mt-8 gap-3">
            <Button 
              variant="outline" 
              size="icon" 
              className="rounded-full"
              onClick={prev}
            >
              <ChevronLeft className="h-5 w-5" />
              <span className="sr-only">Previous</span>
            </Button>
            
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={cn(
                    "w-2.5 h-2.5 rounded-full transition-all",
                    current === index 
                      ? "bg-primary scale-125" 
                      : "bg-primary/30 hover:bg-primary/50"
                  )}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            
            <Button 
              variant="outline" 
              size="icon" 
              className="rounded-full" 
              onClick={next}
            >
              <ChevronRight className="h-5 w-5" />
              <span className="sr-only">Next</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
