import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, Database, Network, Search, ServerCog, Shield, Terminal, Settings, LineChart, Server, Cpu, Cloud } from "lucide-react";
import { Link } from "react-router-dom";

const ServiceCard = ({ title, description, icon, delay, isVisible }) => (
  <div
    className={cn(
      "bg-card rounded-lg p-8 border border-border shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300",
      `transition-all duration-700 delay-${delay}`,
      isVisible ? "opacity-100" : "opacity-0 translate-y-10"
    )}
  >
    <div className="p-3 rounded-lg bg-primary/10 w-fit mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-medium mb-3">{title}</h3>
    <p className="text-muted-foreground mb-6">{description}</p>
    <Button variant="ghost" className="p-0 h-auto text-primary group">
      Learn more
      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
    </Button>
  </div>
);

const Services = () => {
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

  const services = [
    {
      title: "Software Testing",
      description: "Comprehensive testing services to ensure your applications are bug-free, secure, and meet quality standards.",
      icon: <Search className="h-6 w-6 text-primary" />,
      delay: 300
    },
    {
      title: "AI Development",
      description: "Custom AI solutions to automate processes, gain insights from data, and create intelligent applications.",
      icon: <ServerCog className="h-6 w-6 text-primary" />,
      delay: 350
    },
    {
      title: "IT Consulting",
      description: "Strategic technology consulting to help you make informed decisions and optimize your IT infrastructure.",
      icon: <Network className="h-6 w-6 text-primary" />,
      delay: 400
    },
    {
      title: "Custom Software",
      description: "Tailored software solutions designed to address your specific business challenges and requirements.",
      icon: <Code className="h-6 w-6 text-primary" />,
      delay: 450
    },
    {
      title: "Data Analytics",
      description: "Transform your raw data into actionable insights with our advanced analytics solutions.",
      icon: <Database className="h-6 w-6 text-primary" />,
      delay: 500
    },
    {
      title: "Security Services",
      description: "Protect your digital assets with our comprehensive cybersecurity services and solutions.",
      icon: <Shield className="h-6 w-6 text-primary" />,
      delay: 550
    },
    {
      title: "DevOps Solutions",
      description: "Streamline your development and operations with our DevOps practices and tools.",
      icon: <Terminal className="h-6 w-6 text-primary" />,
      delay: 600
    },
    {
      title: "System Integration",
      description: "Seamlessly connect your disparate systems and applications for improved efficiency.",
      icon: <Settings className="h-6 w-6 text-primary" />,
      delay: 650
    },
    {
      title: "Performance Optimization",
      description: "Enhance the speed and efficiency of your applications and systems.",
      icon: <LineChart className="h-6 w-6 text-primary" />,
      delay: 700
    },
    {
      title: "Cloud Services",
      description: "Leverage the power of cloud computing with our migration and management services.",
      icon: <Cloud className="h-6 w-6 text-primary" />,
      delay: 750
    },
    {
      title: "Infrastructure Management",
      description: "Reliable management and monitoring of your IT infrastructure.",
      icon: <Server className="h-6 w-6 text-primary" />,
      delay: 800
    },
    {
      title: "IoT Solutions",
      description: "Connect and manage your devices with our Internet of Things services.",
      icon: <Cpu className="h-6 w-6 text-primary" />,
      delay: 850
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
              OUR SERVICES
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold">
              Comprehensive IT Solutions
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We offer a wide range of services to help businesses solve complex problems and drive growth through technology.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section ref={sectionRef} className="py-24">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.description}
                icon={service.icon}
                delay={service.delay}
                isVisible={isVisible}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary">
        <div className="container px-4 mx-auto">
          <div
            className={cn(
              "max-w-4xl mx-auto text-center space-y-8 transition-all duration-1000",
              isVisible ? "opacity-100" : "opacity-0 translate-y-10"
            )}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold">
              Need a customized solution?
            </h2>
            <p className="text-xl text-muted-foreground">
              Our team can create a tailored service package to meet your specific business requirements.
            </p>
            <Button size="lg" className="rounded-full">
              <Link to="/contact" className="flex items-center">
                Contact Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
