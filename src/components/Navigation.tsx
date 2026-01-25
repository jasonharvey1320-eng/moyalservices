import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Accueil", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Tarifs", path: "/tarifs" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-elegant"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 animated-glow">
              <span className="text-white font-bold text-xl">CC</span>
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-xl text-primary">
                Moyal Services
              </span>
              <span className="text-xs text-muted-foreground">
                Espace Numérique
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`gradient-white-orange font-medium transition-all duration-300 ${
                  location.pathname === link.path
                    ? "text-orange-600 font-semibold"
                    : "text-foreground"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Contact Info & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:+237693378712"
              className="gradient-white-orange flex items-center space-x-2 text-sm font-medium text-foreground"
            >
              <Phone className="w-4 h-4" />
              <span>+237 693 37 87 12</span>
            </a>
            <Button size="sm" className="gradient-primary" asChild>
              <Link to="/contact">Devis Gratuit</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 animate-fade-in">
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`gradient-white-orange font-medium transition-all duration-300 ${
                    location.pathname === link.path
                      ? "text-orange-600 font-semibold"
                      : "text-foreground"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="tel:+237693378712"
                className="gradient-white-orange flex items-center justify-center space-x-2 text-sm font-medium text-foreground"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Phone className="w-4 h-4" />
                <span>+237 693 37 87 12</span>
              </a>
              <Button className="gradient-primary w-full" asChild>
                <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>Devis Gratuit</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
