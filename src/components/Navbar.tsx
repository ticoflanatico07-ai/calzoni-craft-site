import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logoCalzoni from "@/assets/logo-calzoni.png";
import { trackOrderClick } from "@/lib/analytics";
import { ANOTAAI_LINK } from "@/lib/constants";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "Início", href: "#inicio" },
  { label: "Cardápio", href: ANOTAAI_LINK },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setIsMobileOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => { window.removeEventListener("scroll", handleScroll); window.removeEventListener("keydown", closeOnEscape); };
  }, []);

  const navigationLink = (item: typeof navItems[number]) => (
    <a href={item.href} target={item.href === ANOTAAI_LINK ? "_blank" : undefined} rel={item.href === ANOTAAI_LINK ? "noopener noreferrer" : undefined} onClick={() => setIsMobileOpen(false)} className="font-body text-sm font-semibold uppercase text-foreground hover:text-primary transition-colors block py-2">{item.label}</a>
  );

  return (
    <nav aria-label="Navegação principal" className={`fixed top-0 left-0 right-16 md:right-24 z-50 transition-colors border-b ${isMobileOpen || isScrolled ? "bg-background border-border" : "bg-background/90 border-transparent"}`}>
      <div className="container mx-auto flex items-center justify-between gap-2 px-4 py-3">
        <a href="#inicio" aria-label="Calzoni — início"><img src={logoCalzoni} alt="Calzoni Pizzaria" className="h-11 w-auto rounded-md" /></a>
        <ul className="hidden lg:flex items-center gap-6">{navItems.map((item) => <li key={item.label}>{navigationLink(item)}</li>)}</ul>
        <div className="flex items-center gap-1">
          <Button asChild size="sm" className="text-xs lg:text-sm"><a href={ANOTAAI_LINK} target="_blank" rel="noopener noreferrer" onClick={() => trackOrderClick("navbar_desktop")}>Peça Agora</a></Button>
          <Button variant="ghost" size="icon" className="lg:hidden shrink-0" onClick={() => setIsMobileOpen((open) => !open)} aria-label={isMobileOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={isMobileOpen} aria-controls="menu-mobile">{isMobileOpen ? <X /> : <Menu />}</Button>
        </div>
      </div>
      {isMobileOpen && <div id="menu-mobile" className="lg:hidden bg-background border-t border-border max-h-[70svh] overflow-y-auto"><ul className="px-6 py-4 divide-y divide-border">{navItems.map((item) => <li className="py-2" key={item.label}>{navigationLink(item)}</li>)}</ul></div>}
    </nav>
  );
};
export default Navbar;
