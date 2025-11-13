
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);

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
      className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-10 left-1/4 w-72 h-72 bg-primary/10 rounded-full filter blur-3xl opacity-60" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-accent rounded-full filter blur-3xl opacity-50" />
      </div>

      <div className="container px-4 mx-auto">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div
            className={`transition-all duration-1000 delay-100 ${isVisible ? 'opacity-100' : 'opacity-0 translate-y-10'}`}
          >
            <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider text-primary bg-primary/10 rounded-full mb-6">
              INNOVATION THROUGH TECHNOLOGY
            </span>
          </div>

          <h1
            className={`text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold leading-tight md:leading-tight lg:leading-tight text-balance transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100' : 'opacity-0 translate-y-10'}`}
          >
            Transforming Business with
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600"> Testing & AI</span> Solutions
          </h1>

          <p
            className={`text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100' : 'opacity-0 translate-y-10'}`}
          >
            We deliver cutting-edge software testing and AI development services to help businesses thrive in the digital era.
          </p>

          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center pt-4 transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0 translate-y-10'}`}
            style={{ transitionDelay: "400ms" }}
          >
            <Link to="/getstarted" className="flex-1 sm:flex-none">
              <Button size="lg" className="w-full rounded-full text-md px-8">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/services" className="flex-1 sm:flex-none">
              <Button variant="outline" size="lg" className="w-full rounded-full text-md px-8">
                Our Services
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div
          className={`mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0 translate-y-10'}`}
        >
          <div className="glass-panel rounded-lg p-6 text-center">
            <div className="font-display font-bold text-3xl md:text-4xl text-primary">12+</div>
            <div className="text-sm md:text-base text-muted-foreground mt-2">Years Experience</div>
          </div>

          <div className="glass-panel rounded-lg p-6 text-center">
            <div className="font-display font-bold text-3xl md:text-4xl text-primary">Personalised</div>
            <div className="text-sm md:text-base text-muted-foreground mt-2">Bespoke AI</div>
          </div>

          <div className="glass-panel rounded-lg p-6 text-center">
            <div className="font-display font-bold text-3xl md:text-4xl text-primary">Trusted</div>
            <div className="text-sm md:text-base text-muted-foreground mt-2">Technology Partner</div>
          </div>

          <div className="glass-panel rounded-lg p-6 text-center">
            <div className="font-display font-bold text-3xl md:text-4xl text-primary">Quality</div>
            <div className="text-sm md:text-base text-muted-foreground mt-2">First Approach</div>
          </div>
        </div>
      </div>
    </section>
  );
}
