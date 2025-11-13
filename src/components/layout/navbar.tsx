import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/ui/nav-link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/auth-context";
import { toast } from "@/components/ui/use-toast";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isAuthenticated, user, logout, isLoading } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
    toast({
      title: "Signed out",
      description: "You have been signed out successfully.",
    });
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out py-6",
        isScrolled ? "bg-background/80 backdrop-blur-lg shadow-sm py-4" : "bg-transparent"
      )}
    >
      <div className="container px-4 mx-auto flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <img
            src="/uploads/8abbfb96-1b13-49d3-b516-99a8df3013c9.png"
            alt="6soft Logo"
            className="h-10 w-auto object-contain"
          />
        </a>

        <nav className="hidden md:flex items-center space-x-8">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/case-studies">Case Studies</NavLink>
          <NavLink to="/careers">Careers</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          {isAuthenticated ? <NavLink to="/mail">Mail</NavLink> : null}
        </nav>

        <div className="hidden md:flex items-center space-x-4">
          {isAuthenticated ? (
            <>
              <span className="text-sm text-muted-foreground">
                {user?.identifier}
              </span>
              <Button
                variant="outline"
                size="sm"
                className="rounded-full"
                onClick={handleLogout}
                disabled={isLoading}
              >
                Log Out
              </Button>
            </>
          ) : (
            <>
              <NavLink to="/login">
                <Button variant="outline" size="sm" className="rounded-full">
                  Log In
                </Button>
              </NavLink>
              <NavLink to="/getstarted">
                <Button size="sm" className="rounded-full">
                  Get Started
                </Button>
              </NavLink>
            </>
          )}
        </div>

        <button
          className="md:hidden text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div className={cn(
        "fixed inset-0 bg-background z-40 md:hidden transition-transform duration-300 ease-in-out transform",
        isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
      )}>
        <div className="container h-full flex flex-col pt-20 pb-6 px-4">
          <nav className="flex flex-col space-y-6 text-lg">
            <NavLink
              to="/"
              className="py-3 border-b border-border"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </NavLink>
            <NavLink
              to="/services"
              className="py-3 border-b border-border"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Services
            </NavLink>
            <NavLink
              to="/about"
              className="py-3 border-b border-border"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </NavLink>
            <NavLink
              to="/case-studies"
              className="py-3 border-b border-border"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Case Studies
            </NavLink>
            <NavLink
              to="/careers"
              className="py-3 border-b border-border"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Careers
            </NavLink>
            <NavLink
              to="/contact"
              className="py-3 border-b border-border"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </NavLink>
            {isAuthenticated ? (
              <NavLink
                to="/mail"
                className="py-3 border-b border-border"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Mail
              </NavLink>
            ) : null}
          </nav>

          <div className="mt-auto grid grid-cols-2 gap-4">
            {isAuthenticated ? (
              <>
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full"
                  onClick={handleLogout}
                  disabled={isLoading}
                >
                  Log Out
                </Button>
                <NavLink to="/getstarted">
                  <Button size="lg" className="w-full" onClick={() => setIsMobileMenuOpen(false)}>
                    Get Started
                  </Button>
                </NavLink>
              </>
            ) : (
              <>
                <NavLink to="/login">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Log In
                  </Button>
                </NavLink>
                <NavLink to="/getstarted">
                  <Button
                    size="lg"
                    className="w-full"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Get Started
                  </Button>
                </NavLink>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
