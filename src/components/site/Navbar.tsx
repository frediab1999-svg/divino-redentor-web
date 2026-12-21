import { useState, useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import logo from "@/assets/logo-edr.png";
import logoNavidad from "@/assets/navidad/logo-edr-dorado.webp";
import { WHATSAPP_URL, isChristmasSeason } from "@/data/church";
import { SiteLink } from "./SiteLink";
import { WhatsAppIcon } from "./section-icons";

const NAV_LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "/historia", label: "Historia" },
  { href: "#testimonios", label: "Testimonios" },
  { href: "#liderazgo", label: "Liderazgo" },
  { href: "#ministerios", label: "Ministerios" },
  { href: "#eventos", label: "Eventos" },
  { href: "#galeria", label: "Galería" },
  { href: "#contacto", label: "Contacto" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sobre fondo oscuro (portada de Navidad y /historia) la barra va en claro arriba del todo.
  const christmas = isChristmasSeason();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const onDark = (christmas || pathname === "/historia") && !scrolled;

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/90 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 lg:px-6 xl:px-10 h-18 flex items-center justify-between gap-4">
        {/* Logo */}
        <SiteLink href="#inicio" className="flex items-center gap-2.5 shrink-0">
          <img
            src={christmas ? logoNavidad : logo}
            alt="Logo El Divino Redentor"
            className={`rounded-full object-contain ${christmas ? "h-12 w-12" : "h-11 w-11 bg-white ring-1 ring-border"}`}
          />
          <span
            className={`font-display text-lg leading-tight ${christmas ? "" : "hidden sm:block"} ${onDark ? "text-primary-foreground" : "text-primary"}`}
          >
            El Divino Redentor
          </span>
        </SiteLink>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-4 xl:gap-6">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <SiteLink
                href={l.href}
                aria-current={l.href === pathname ? "page" : undefined}
                className={`text-sm transition-colors ${onDark ? "text-primary-foreground/85 hover:text-primary-foreground" : "text-foreground/75 hover:text-gold"} aria-[current=page]:underline aria-[current=page]:underline-offset-8`}
              >
                {l.label}
              </SiteLink>
            </li>
          ))}
        </ul>

        {/* CTA + hamburger */}
        <div className="flex items-center gap-2">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${onDark ? "border border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10" : "bg-primary text-primary-foreground hover:bg-primary/90"}`}
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp
          </a>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            className={`lg:hidden p-2 rounded-md transition-colors ${onDark ? "text-primary-foreground hover:bg-primary-foreground/10" : "text-primary hover:bg-primary/5"}`}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {open ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        aria-hidden={!open}
        inert={!open}
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-screen border-t" : "max-h-0"
        } bg-background border-border`}
      >
        <ul className="px-5 py-4 space-y-0.5">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <SiteLink
                href={l.href}
                aria-current={l.href === pathname ? "page" : undefined}
                onClick={() => setOpen(false)}
                className="block py-2.5 px-3 rounded-lg text-foreground/80 hover:text-gold hover:bg-secondary aria-[current=page]:bg-secondary transition-colors text-sm"
              >
                {l.label}
              </SiteLink>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
