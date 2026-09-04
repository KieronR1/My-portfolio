import { useEffect, useState } from "react";
import { cn } from "../lib/utils";

const NavItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={cn(
        "fixed z-40 w-full transition-all duration-300",
        isScrolled ? "bg-background/80 py-3 shadow-xs backdrop-blur-md" : "py-5"
      )}
    >
      
      <div className="container flex items-center justify-between md:pr-16">
        <a href="#hero" className="flex items-center text-xl font-bold text-primary">
          <span className="relative z-10">
            <span className="text-glow text-foreground">Kieron's</span> Portfolio
          </span>
        </a>

        {/* Desktop navigation links */}
        <div className="hidden items-center gap-6 md:flex">
          {NavItems.map((item) => (
            <a key={item.name} href={item.href} className="text-sm text-foreground/80 hover:text-primary transition-colors duration-300">
              {item.name}
            </a>
          ))}
        </div>



        {/* Mobile navigation menu */}
        <div className={cn("fixed inset-0 bg-background/95 backdrop-blur-md z-40 flex flex-col items-center justify-center",
          "transition-all duration-300 md:hidden",
          isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}> 

          <div className="flex flex-col space-y-4 text-xl text-center">
          {NavItems.map((item) => (
            <a key={item.name} href={item.href} className="text-sm text-foreground/80 hover:text-primary transition-colors duration-300"
            onClick={() => setIsMenuOpen(false)}
            >
              {item.name}
            </a>
          ))}
          </div>
        </div>

      </div>
    </nav>
  );
};