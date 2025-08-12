import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X, Phone } from "lucide-react";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/products", label: "Products & Services" },
    { href: "/projects", label: "Projects" },
    { href: "/subsidy", label: "Subsidy & Financing" },
    { href: "/contact", label: "Contact Us" },
  ];

  const isActive = (href: string) => location.pathname === href;

  const NavLinks = ({ mobile = false, onClick = () => {} }) => (
    <>
      {navItems.map((item) => (
        <Link
          key={item.href}
          to={item.href}
          onClick={onClick}
          className={`${
            mobile
              ? "block px-3 py-2 text-base font-medium"
              : "px-3 py-2 text-sm font-medium"
          } transition-colors hover:text-primary ${
            isActive(item.href) 
              ? "text-primary font-semibold" 
              : "text-foreground/80"
          }`}
        >
          {item.label}
        </Link>
      ))}
    </>
  );

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">A</span>
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-lg leading-none">Arc Urja Manthan</span>
              <span className="text-xs text-muted-foreground">Solar Solution</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            <NavLinks />
          </div>

          {/* CTA Button & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <a 
              href="tel:+919997754666"
              className="hidden sm:flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span className="text-sm font-medium">+91 99977 54666</span>
            </a>
            
            <Button variant="default" size="sm" className="hidden sm:inline-flex">
              Get Free Quote
            </Button>

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between pb-4 border-b">
                    <span className="font-heading font-bold text-lg">Menu</span>
                  </div>
                  
                  <div className="flex flex-col space-y-2 mt-6">
                    <NavLinks mobile onClick={() => setIsOpen(false)} />
                  </div>
                  
                  <div className="mt-auto space-y-4 pt-6 border-t">
                    <a 
                      href="tel:+919997754666"
                      className="flex items-center space-x-2 text-primary"
                    >
                      <Phone className="h-4 w-4" />
                      <span>+91 99977 54666</span>
                    </a>
                    <Button className="w-full">Get Free Quote</Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;