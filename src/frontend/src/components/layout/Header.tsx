import { Button } from "@/components/ui/button";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const prevPathRef = useRef(currentPath);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (prevPathRef.current !== currentPath) {
    prevPathRef.current = currentPath;
    if (mobileOpen) setMobileOpen(false);
  }

  return (
    <header
      className={`sticky top-0 z-50 bg-card border-b border-border transition-smooth ${
        scrolled ? "shadow-soft" : "shadow-none"
      }`}
    >
      <div className="container max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 group"
            data-ocid="header.logo_link"
          >
            <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center flex-shrink-0">
              <span className="text-primary-foreground text-xs font-display font-bold tracking-wider">
                BC
              </span>
            </div>
            <span className="font-display font-semibold text-lg text-foreground tracking-natural">
              BuildCraft<span className="text-accent">Pro</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => {
              const isActive = currentPath === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-4 py-2 text-sm font-body font-medium rounded-md transition-subtle ${
                    isActive
                      ? "text-foreground bg-secondary"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                  }`}
                  data-ocid={`header.nav_${link.label.toLowerCase()}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden md:block"
              data-ocid="header.get_quote_button"
            >
              <Button
                variant="default"
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-display font-medium tracking-wide text-sm px-5"
              >
                Get Quote
              </Button>
            </Link>

            <button
              type="button"
              className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-subtle"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              data-ocid="header.mobile_menu_toggle"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="md:hidden border-t border-border bg-card animate-slide-down"
          data-ocid="header.mobile_menu"
        >
          <nav className="container mx-auto px-6 py-4 flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = currentPath === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-4 py-3 text-sm font-body font-medium rounded-md transition-subtle ${
                    isActive
                      ? "text-foreground bg-secondary"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                  }`}
                  data-ocid={`header.mobile_nav_${link.label.toLowerCase()}`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              to="/contact"
              className="mt-2"
              data-ocid="header.mobile_get_quote"
            >
              <Button
                variant="default"
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-display font-medium"
              >
                Get Quote
              </Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
