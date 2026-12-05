import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { cn } from "@/lib/utils";
import ThemeToggle from "./ThemeToggle";
import { SpiderToggle } from "./SpiderTheme";
import { Button } from "./ui/button";

const NAV_LINKS = [
  { to: "/about", label: "About" },
  { to: "/project", label: "Projects" },
  { to: "/experience", label: "Experience" },
  { to: "/blog", label: "Writing" },
];

function Wordmark() {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label="Aryan Kumar, home">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground text-[13px] font-semibold tracking-tight text-background transition-transform group-hover:-rotate-6">
        AK
      </span>
      <span className="text-[15px] font-semibold tracking-tight">Aryan Kumar</span>
    </Link>
  );
}

function navLinkClass({ isActive }) {
  return cn(
    "rounded-full px-3.5 py-1.5 text-sm transition-colors",
    isActive
      ? "bg-accent font-medium text-foreground"
      : "text-muted-foreground hover:text-foreground"
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setIsOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        isScrolled || isOpen
          ? "border-border bg-background/80 backdrop-blur-xl"
          : "border-transparent bg-background/0"
      )}
    >
      <nav className="container-page flex h-16 items-center justify-between">
        <Wordmark />

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} className={navLinkClass}>
              {label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <SpiderToggle />
          <ThemeToggle />
          <Button asChild size="sm" className="hidden md:inline-flex">
            <Link to="/resume">Resume</Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </Button>
        </div>
      </nav>

      {isOpen && (
        <div id="mobile-menu" className="border-t md:hidden">
          <div className="container-page flex flex-col gap-1 py-4 animate-in fade-in slide-in-from-top-2 duration-200">
            {[...NAV_LINKS, { to: "/resume", label: "Resume" }].map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  cn(
                    "rounded-xl px-3 py-2.5 text-[15px] transition-colors",
                    isActive
                      ? "bg-accent font-medium text-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  )
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
