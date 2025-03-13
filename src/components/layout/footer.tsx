import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-secondary pt-20 pb-6">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-muted">
          <div className="md:col-span-4 space-y-6">
            <div className="flex items-center gap-2">
              <img 
                src="/lovable-uploads/8abbfb96-1b13-49d3-b516-99a8df3013c9.png" 
                alt="6soft Logo" 
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="text-muted-foreground">
              Transforming businesses through innovative software testing and AI solutions.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
          
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-medium text-foreground">Services</h4>
            <ul className="space-y-2.5">
              <li><a href="/services" className="text-muted-foreground hover:text-primary transition-colors">Software Testing</a></li>
              <li><a href="/services" className="text-muted-foreground hover:text-primary transition-colors">AI Solutions</a></li>
              <li><a href="/services" className="text-muted-foreground hover:text-primary transition-colors">IT Consulting</a></li>
              <li><a href="/services" className="text-muted-foreground hover:text-primary transition-colors">Development</a></li>
            </ul>
          </div>
          
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-medium text-foreground">Company</h4>
            <ul className="space-y-2.5">
              <li><a href="/about" className="text-muted-foreground hover:text-primary transition-colors">About Us</a></li>
              <li><a href="/careers" className="text-muted-foreground hover:text-primary transition-colors">Careers</a></li>
              <li><a href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</a></li>
              <li><a href="/blog" className="text-muted-foreground hover:text-primary transition-colors">Blog</a></li>
            </ul>
          </div>
          
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-medium text-foreground">Stay updated</h4>
            <p className="text-muted-foreground">
              Subscribe to our newsletter for the latest news and insights.
            </p>
            <div className="flex gap-2">
              <Input 
                type="email" 
                placeholder="Your email address" 
                className="rounded-full"
              />
              <Button className="rounded-full min-w-20">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {currentYear} 6soft Ltd. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
            <a href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="/terms" className="text-muted-foreground hover:text-primary transition-colors">
              Terms of Service
            </a>
            <a href="/cookies" className="text-muted-foreground hover:text-primary transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
