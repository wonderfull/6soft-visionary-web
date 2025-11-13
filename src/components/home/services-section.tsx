
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Code, Database, Network, Search, ServerCog, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  delay: number;
  isVisible: boolean;
}

const ServiceCard = ({ title, description, icon, delay, isVisible }: ServiceCardProps) => (
  <div 
    className={cn(
      "bg-card rounded-lg p-8 border border-border shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-700",
      isVisible ? "opacity-100" : "opacity-0 translate-y-10"
    )}
    style={{ transitionDelay: `${delay}ms` }}
  >
    <div className="p-3 rounded-lg bg-primary/10 w-fit mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-medium mb-3">{title}</h3>
    <p className="text-muted-foreground">{description}</p>
  </div>
);

export function ServicesSection() {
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
      className="py-24 bg-secondary"
    >
      <div className="container px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span 
            className={cn(
              "inline-block px-3 py-1 text-xs font-medium tracking-wider text-primary bg-primary/10 rounded-full mb-6 transition-all duration-700",
              isVisible ? "opacity-100" : "opacity-0"
            )}
          >
            OUR SERVICES
          </span>
          <h2 
            className={cn(
              "section-heading mb-6 transition-all duration-700 delay-100",
              isVisible ? "opacity-100" : "opacity-0 translate-y-10"
            )}
          >
            Comprehensive IT Solutions
          </h2>
          <p 
            className={cn(
              "section-subheading transition-all duration-700 delay-200",
              isVisible ? "opacity-100" : "opacity-0 translate-y-10"
            )}
          >
            We provide end-to-end services to help businesses succeed with technology, from software testing to AI implementation.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ServiceCard
            title="Software Testing"
            description="Comprehensive testing services to ensure your applications are bug-free, secure, and meet quality standards."
            icon={<Search className="h-6 w-6 text-primary" />}
            delay={300}
            isVisible={isVisible}
          />
          
          <ServiceCard
            title="AI Development"
            description="Custom AI solutions to automate processes, gain insights from data, and create intelligent applications."
            icon={<ServerCog className="h-6 w-6 text-primary" />}
            delay={400}
            isVisible={isVisible}
          />
          
          <ServiceCard
            title="IT Consulting"
            description="Strategic technology consulting to help you make informed decisions and optimize your IT infrastructure."
            icon={<Network className="h-6 w-6 text-primary" />}
            delay={500}
            isVisible={isVisible}
          />
          
          <ServiceCard
            title="Custom Software"
            description="Tailored software solutions designed to address your specific business challenges and requirements."
            icon={<Code className="h-6 w-6 text-primary" />}
            delay={600}
            isVisible={isVisible}
          />
          
          <ServiceCard
            title="Data Analytics"
            description="Transform your raw data into actionable insights with our advanced analytics solutions."
            icon={<Database className="h-6 w-6 text-primary" />}
            delay={700}
            isVisible={isVisible}
          />
          
          <ServiceCard
            title="Security Services"
            description="Protect your digital assets with our comprehensive cybersecurity services and solutions."
            icon={<Shield className="h-6 w-6 text-primary" />}
            delay={800}
            isVisible={isVisible}
          />
        </div>
        
        <div 
          className={cn(
            "mt-16 text-center transition-all duration-700",
            isVisible ? "opacity-100" : "opacity-0 translate-y-10"
          )}
          style={{ transitionDelay: "900ms" }}
        >
          <Button className="rounded-full">
            Explore All Services
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
