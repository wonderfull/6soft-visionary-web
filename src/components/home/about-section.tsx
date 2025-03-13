
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  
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
      className="py-24"
    >
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div 
            className={cn(
              "transition-all duration-700",
              isVisible ? "opacity-100" : "opacity-0 translate-x-[-20px]"
            )}
          >
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-accent">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
                  alt="Team collaboration"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-2xl -z-10"></div>
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/40 to-transparent rounded-2xl"></div>
            </div>
          </div>
          
          <div 
            className={cn(
              "space-y-6 transition-all duration-700",
              isVisible ? "opacity-100" : "opacity-0 translate-x-[20px]"
            )}
          >
            <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider text-primary bg-primary/10 rounded-full">
              ABOUT 6SOFT
            </span>
            
            <h2 className="section-heading">
              We build software that <span className="text-primary">powers innovation</span>
            </h2>
            
            <p className="text-muted-foreground text-lg">
              Founded with a vision for excellence, 6soft Ltd has been at the forefront of software testing and AI development for 12 years. We combine technical expertise with business acumen to deliver solutions that drive real results.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-4">
              <div>
                <h4 className="text-xl font-medium mb-2">Our Mission</h4>
                <p className="text-muted-foreground">
                  To empower businesses with innovative technology solutions that drive growth and efficiency.
                </p>
              </div>
              
              <div>
                <h4 className="text-xl font-medium mb-2">Our Vision</h4>
                <p className="text-muted-foreground">
                  To be the leading provider of software testing and AI solutions globally.
                </p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <Button className="rounded-full">Learn More</Button>
              <Button variant="outline" className="rounded-full">Meet the Team</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
