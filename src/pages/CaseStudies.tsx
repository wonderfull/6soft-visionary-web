
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface CaseStudy {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  results: string[];
}

const caseStudies: CaseStudy[] = [
  {
    id: 1,
    title: "AI-Powered Customer Service Platform",
    category: "AI Development",
    description: "Developed an AI chatbot solution for a Fortune 500 retail company, automating customer inquiries and reducing response times.",
    image: "https://images.unsplash.com/photo-1579869847557-1f67382cc158?q=80&w=2134&auto=format&fit=crop",
    results: [
      "Reduced customer response time by 85%",
      "Handled 75% of inquiries without human intervention",
      "Increased customer satisfaction scores by 32%"
    ]
  },
  {
    id: 2,
    title: "Comprehensive Testing for Banking App",
    category: "Software Testing",
    description: "Implemented an end-to-end testing strategy for a major banking application, ensuring security compliance and performance.",
    image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=2070&auto=format&fit=crop",
    results: [
      "Identified and resolved 150+ critical security vulnerabilities",
      "Improved app performance by 40%",
      "Reduced post-release issues by 75%"
    ]
  },
  {
    id: 3,
    title: "Predictive Maintenance System for Manufacturing",
    category: "AI Solutions",
    description: "Created a machine learning system that predicts equipment failures before they occur, optimizing maintenance schedules.",
    image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?q=80&w=2070&auto=format&fit=crop",
    results: [
      "Reduced unplanned downtime by 63%",
      "Decreased maintenance costs by 28%",
      "Extended equipment lifespan by an average of 2.5 years"
    ]
  },
  {
    id: 4,
    title: "Healthcare Data Analytics Platform",
    category: "Data Analytics",
    description: "Developed a comprehensive analytics solution for a healthcare provider to improve patient outcomes and operational efficiency.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop",
    results: [
      "Reduced average hospital stay by 1.8 days",
      "Improved resource allocation efficiency by 35%",
      "Enhanced diagnostic accuracy by 27%"
    ]
  },
  {
    id: 5,
    title: "Automated Supply Chain Optimization",
    category: "AI Solutions",
    description: "Implemented an AI-driven supply chain management system for a global logistics company, optimizing routes and inventory.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop",
    results: [
      "Reduced transportation costs by 23%",
      "Decreased inventory holding costs by 18%",
      "Improved delivery time accuracy by 42%"
    ]
  },
  {
    id: 6,
    title: "Cloud Migration for Financial Services",
    category: "IT Consulting",
    description: "Guided a financial services firm through a complete migration from legacy systems to cloud-based infrastructure.",
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=2070&auto=format&fit=crop",
    results: [
      "Reduced operational costs by 40%",
      "Improved system scalability and flexibility",
      "Enhanced security compliance and data protection"
    ]
  }
];

const CaseStudyCard = ({ caseStudy, isVisible, delay }) => (
  <div 
    className={cn(
      "bg-card rounded-lg overflow-hidden border border-border shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-700",
      isVisible ? "opacity-100" : "opacity-0 translate-y-10"
    )}
    style={{ transitionDelay: `${delay}ms` }}
  >
    <div className="aspect-video overflow-hidden">
      <img
        src={caseStudy.image}
        alt={caseStudy.title}
        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
      />
    </div>
    <div className="p-6 space-y-4">
      <span className="inline-block px-2 py-1 text-xs font-medium tracking-wider text-primary bg-primary/10 rounded-full">
        {caseStudy.category}
      </span>
      <h3 className="text-xl font-medium">{caseStudy.title}</h3>
      <p className="text-muted-foreground">{caseStudy.description}</p>
      <div className="pt-2">
        <h4 className="text-sm font-medium mb-2">Key Results:</h4>
        <ul className="space-y-1">
          {caseStudy.results.map((result, index) => (
            <li key={index} className="text-sm text-muted-foreground">• {result}</li>
          ))}
        </ul>
      </div>
      <Button variant="ghost" className="p-0 h-auto text-primary group">
        View Case Study
        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Button>
    </div>
  </div>
);

const CaseStudies = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [filter, setFilter] = useState("All");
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
  
  const categories = ["All", ...Array.from(new Set(caseStudies.map(study => study.category)))];
  
  const filteredCaseStudies = filter === "All" 
    ? caseStudies 
    : caseStudies.filter(study => study.category === filter);
  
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
              CASE STUDIES
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold">
              Our Success Stories
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore how we've helped businesses across industries achieve their goals with our innovative solutions.
            </p>
          </div>
        </div>
      </section>
      
      {/* Filter */}
      <section className="py-12 border-b border-border">
        <div className="container px-4 mx-auto">
          <div 
            className={cn(
              "flex flex-wrap justify-center gap-4 transition-all duration-700",
              isVisible ? "opacity-100" : "opacity-0"
            )}
          >
            {categories.map(category => (
              <Button
                key={category}
                variant={filter === category ? "default" : "outline"}
                className="rounded-full"
                onClick={() => setFilter(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>
      
      {/* Case Studies Grid */}
      <section ref={sectionRef} className="py-24">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCaseStudies.map((caseStudy, index) => (
              <CaseStudyCard 
                key={caseStudy.id}
                caseStudy={caseStudy}
                isVisible={isVisible}
                delay={300 + (index * 50)}
              />
            ))}
          </div>
          
          {filteredCaseStudies.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No case studies found for this category.</p>
            </div>
          )}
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
              Ready to create your own success story?
            </h2>
            <p className="text-xl text-muted-foreground">
              Let's discuss how we can help your business achieve its technology goals.
            </p>
            <Link to="/contact">
              <Button size="lg" className="rounded-full">
                Get in Touch
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudies;
