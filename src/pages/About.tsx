
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const About = () => {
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
  
  const teamMembers = [
    {
      name: "Michael Thompson",
      role: "CEO & Founder",
      image: "https://randomuser.me/api/portraits/men/75.jpg",
    },
    {
      name: "Jessica Chen",
      role: "CTO",
      image: "https://randomuser.me/api/portraits/women/42.jpg",
    },
    {
      name: "Robert Wilson",
      role: "Head of AI Development",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Sophia Rodriguez",
      role: "Lead Software Tester",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
    }
  ];
  
  return (
    <div>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-accent">
        <div className="container px-4 mx-auto">
          <div 
            className={cn(
              "max-w-3xl mx-auto text-center space-y-6 transition-all duration-1000",
              isVisible ? "opacity-100" : "opacity-0 translate-y-10"
            )}
          >
            <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider text-primary bg-primary/10 rounded-full mb-2">
              ABOUT US
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold">
              Our Story
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Learn about 6soft Ltd, our mission, and the talented team behind our innovative solutions.
            </p>
          </div>
        </div>
      </section>
      
      {/* Our Story */}
      <section ref={sectionRef} className="py-24">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div 
              className={cn(
                "transition-all duration-700",
                isVisible ? "opacity-100" : "opacity-0 translate-x-[-20px]"
              )}
            >
              <div className="relative">
                <div className="aspect-video rounded-2xl overflow-hidden bg-accent">
                  <img
                    src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop"
                    alt="6soft office"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-2xl -z-10"></div>
              </div>
            </div>
            
            <div 
              className={cn(
                "space-y-6 transition-all duration-700",
                isVisible ? "opacity-100" : "opacity-0 translate-x-[20px]"
              )}
            >
              <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider text-primary bg-primary/10 rounded-full">
                OUR JOURNEY
              </span>
              
              <h2 className="text-3xl md:text-4xl font-display font-bold">
                From startup to industry leader
              </h2>
              
              <p className="text-muted-foreground text-lg">
                Founded in 2015, 6soft Ltd began with a simple mission: to help businesses leverage technology more effectively. What started as a small team of passionate developers has grown into a leading provider of software testing and AI solutions.
              </p>
              
              <p className="text-muted-foreground text-lg">
                Over the years, we've worked with companies of all sizes, from startups to Fortune 500 enterprises, delivering solutions that drive real business results. Our commitment to quality, innovation, and client satisfaction has been the cornerstone of our success.
              </p>
              
              <div className="pt-4">
                <Button className="rounded-full">Our Achievements</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Values */}
      <section className="py-24 bg-secondary">
        <div className="container px-4 mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span 
              className={cn(
                "inline-block px-3 py-1 text-xs font-medium tracking-wider text-primary bg-primary/10 rounded-full mb-6 transition-all duration-700",
                isVisible ? "opacity-100" : "opacity-0"
              )}
            >
              OUR VALUES
            </span>
            <h2 
              className={cn(
                "section-heading mb-6 transition-all duration-700 delay-100",
                isVisible ? "opacity-100" : "opacity-0 translate-y-10"
              )}
            >
              What Drives Us
            </h2>
            <p 
              className={cn(
                "section-subheading transition-all duration-700 delay-200",
                isVisible ? "opacity-100" : "opacity-0 translate-y-10"
              )}
            >
              Our core values shape everything we do, from how we develop our solutions to how we interact with our clients.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div 
              className={cn(
                "bg-card rounded-lg p-8 border border-border shadow-sm transition-all duration-700 delay-300",
                isVisible ? "opacity-100" : "opacity-0 translate-y-10"
              )}
            >
              <h3 className="text-xl font-medium mb-4">Innovation</h3>
              <p className="text-muted-foreground">
                We constantly push the boundaries of what's possible, embracing new technologies and approaches to solve complex problems.
              </p>
            </div>
            
            <div 
              className={cn(
                "bg-card rounded-lg p-8 border border-border shadow-sm transition-all duration-700 delay-400",
                isVisible ? "opacity-100" : "opacity-0 translate-y-10"
              )}
            >
              <h3 className="text-xl font-medium mb-4">Excellence</h3>
              <p className="text-muted-foreground">
                We are committed to delivering the highest quality in everything we do, exceeding expectations and setting new standards.
              </p>
            </div>
            
            <div 
              className={cn(
                "bg-card rounded-lg p-8 border border-border shadow-sm transition-all duration-700 delay-500",
                isVisible ? "opacity-100" : "opacity-0 translate-y-10"
              )}
            >
              <h3 className="text-xl font-medium mb-4">Integrity</h3>
              <p className="text-muted-foreground">
                We operate with transparency, honesty, and ethical practices in all our business relationships and decisions.
              </p>
            </div>
            
            <div 
              className={cn(
                "bg-card rounded-lg p-8 border border-border shadow-sm transition-all duration-700 delay-600",
                isVisible ? "opacity-100" : "opacity-0 translate-y-10"
              )}
            >
              <h3 className="text-xl font-medium mb-4">Collaboration</h3>
              <p className="text-muted-foreground">
                We believe in the power of teamwork, both within our organization and in partnership with our clients.
              </p>
            </div>
            
            <div 
              className={cn(
                "bg-card rounded-lg p-8 border border-border shadow-sm transition-all duration-700 delay-700",
                isVisible ? "opacity-100" : "opacity-0 translate-y-10"
              )}
            >
              <h3 className="text-xl font-medium mb-4">Client Focus</h3>
              <p className="text-muted-foreground">
                We put our clients at the center of everything we do, building lasting relationships based on trust and mutual success.
              </p>
            </div>
            
            <div 
              className={cn(
                "bg-card rounded-lg p-8 border border-border shadow-sm transition-all duration-700 delay-800",
                isVisible ? "opacity-100" : "opacity-0 translate-y-10"
              )}
            >
              <h3 className="text-xl font-medium mb-4">Adaptability</h3>
              <p className="text-muted-foreground">
                We embrace change and continuously evolve to meet the ever-changing demands of the technology landscape.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Team */}
      <section className="py-24">
        <div className="container px-4 mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider text-primary bg-primary/10 rounded-full mb-6">
              OUR TEAM
            </span>
            <h2 className="section-heading mb-6">
              Meet the Experts
            </h2>
            <p className="section-subheading">
              Our talented team brings together diverse skills and experiences to deliver exceptional results.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div 
                key={index}
                className={cn(
                  "transition-all duration-700",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
                  { "delay-300": index === 0, "delay-400": index === 1, "delay-500": index === 2, "delay-600": index === 3 }
                )}
              >
                <div className="bg-card rounded-lg overflow-hidden border border-border shadow-sm">
                  <div className="aspect-square">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="font-medium text-lg">{member.name}</h3>
                    <p className="text-muted-foreground mt-1">{member.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Button variant="outline" className="rounded-full">
              View Full Team
            </Button>
          </div>
        </div>
      </section>
      
      {/* Why Choose Us */}
      <section className="py-24 bg-accent">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div 
              className={cn(
                "space-y-6 transition-all duration-700",
                isVisible ? "opacity-100" : "opacity-0 translate-x-[-20px]"
              )}
            >
              <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider text-primary bg-primary/10 rounded-full">
                WHY CHOOSE US
              </span>
              
              <h2 className="text-3xl md:text-4xl font-display font-bold">
                What sets us apart
              </h2>
              
              <p className="text-muted-foreground text-lg">
                At 6soft, we differentiate ourselves through our technical expertise, collaborative approach, and commitment to delivering measurable results.
              </p>
              
              <ul className="space-y-4">
                {[
                  "Industry-leading expertise in software testing and AI",
                  "Proven track record with 100+ successful projects",
                  "Dedicated team of certified professionals",
                  "Customized solutions tailored to your business needs",
                  "Transparent communication and project management",
                  "Ongoing support and maintenance"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="rounded-full bg-primary/10 p-1 mt-0.5">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div 
              className={cn(
                "transition-all duration-700",
                isVisible ? "opacity-100" : "opacity-0 translate-x-[20px]"
              )}
            >
              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden bg-accent">
                  <img
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop"
                    alt="Team meeting"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-primary/10 rounded-2xl -z-10"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
