import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { contactEmail, logoMark, socials } from "@/content/portfolio";
import { Cursor } from "@/components/site/Cursor";

const pageLinks: { label: string; href: string; to: "/work" | "/services" | "/about" }[] = [
  { label: "Work", href: "#work", to: "/work" },
  { label: "Services", href: "#services", to: "/services" },
  { label: "About", href: "#about", to: "/about" },
];

type HeaderProps = { home: boolean };

function SiteHeader({ home }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const wide = window.matchMedia("(min-width: 48rem)");
    const closeMenu = () => setMenuOpen(false);
    wide.addEventListener("change", closeMenu);
    window.addEventListener("keydown", onKey);
    return () => {
      wide.removeEventListener("change", closeMenu);
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      {menuOpen && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-40 cursor-default outline-hidden md:hidden"
        />
      )}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${menuOpen || !home ? "border-b border-bone/10 bg-espresso" : scrolled ? "border-b border-bone/10 bg-espresso/85 backdrop-blur-xl" : "border-b border-transparent"}`}
      >
        <div className="mx-auto grid h-16 max-w-[1600px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 md:h-20 md:grid-cols-3 md:px-10">
          {home ? (
            <a
              href="#top"
              className="flex min-w-0 items-center gap-3 text-bone"
              aria-label="VR ArchiTechs, back to top"
            >
              <img
                src={logoMark}
                alt=""
                width={36}
                height={36}
                decoding="async"
                className="h-8 w-8 shrink-0 object-contain md:h-9 md:w-9"
              />
              <span className="truncate text-xs font-medium tracking-[0.16em] uppercase sm:text-sm sm:tracking-[0.18em]">
                VR ArchiTechs
              </span>
            </a>
          ) : (
            <Link
              to="/"
              className="flex min-w-0 items-center gap-3 text-bone"
              aria-label="VR ArchiTechs, home"
            >
              <img
                src={logoMark}
                alt=""
                width={36}
                height={36}
                decoding="async"
                className="h-8 w-8 shrink-0 object-contain md:h-9 md:w-9"
              />
              <span className="truncate text-xs font-medium tracking-[0.16em] uppercase sm:text-sm sm:tracking-[0.18em]">
                VR ArchiTechs
              </span>
            </Link>
          )}

          <nav
            className="hidden justify-center gap-5 md:flex lg:gap-9"
            aria-label="Main navigation"
          >
            {pageLinks.map((item) =>
              home ? (
                <a
                  key={item.label}
                  href={item.href}
                  className="link-underline inline-flex min-h-11 items-center text-xs tracking-[0.2em] text-bone/80 uppercase transition-colors hover:text-bone"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  className="link-underline inline-flex min-h-11 items-center text-xs tracking-[0.2em] text-bone/80 uppercase transition-colors hover:text-bone"
                  activeProps={{ className: "text-bone" }}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="-mr-2.5 p-2.5 text-bone md:hidden"
            >
              {menuOpen ? (
                <X className="h-6 w-6" strokeWidth={1.25} />
              ) : (
                <Menu className="h-6 w-6" strokeWidth={1.25} />
              )}
            </button>
            {home ? (
              <a
                href="#contact"
                className="hidden min-h-11 shrink-0 items-center gap-2 bg-bone px-3 py-2.5 text-[12px] tracking-[0.16em] text-espresso uppercase transition-colors hover:bg-forest hover:text-bone sm:px-5 sm:text-[12px] sm:tracking-[0.2em] md:inline-flex"
              >
                Start a Project <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <Link
                to="/contact"
                className="hidden min-h-11 shrink-0 items-center gap-2 bg-bone px-3 py-2.5 text-[12px] tracking-[0.16em] text-espresso uppercase transition-colors hover:bg-forest hover:text-bone sm:px-5 sm:text-[12px] sm:tracking-[0.2em] md:inline-flex"
              >
                Start a Project <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>

        {menuOpen && (
          <nav
            className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-bone/10 px-5 pt-3 pb-6 shadow-plate md:hidden"
            aria-label="Main navigation"
          >
            <ul>
              {pageLinks.map((item) => (
                <li key={item.label}>
                  {home ? (
                    <a
                      href={item.href}
                      onClick={() => {
                        setMenuOpen(false);
                      }}
                      className="block border-b border-bone/10 py-5 text-[26px] leading-none font-light tracking-[0.14em] text-bone uppercase transition-colors duration-300 hover:text-bone/55"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      to={item.to}
                      onClick={() => setMenuOpen(false)}
                      className="block border-b border-bone/10 py-5 text-[26px] leading-none font-light tracking-[0.14em] text-bone uppercase transition-colors duration-300 hover:text-bone/55"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
              <li>
                {home ? (
                  <a
                    href="#contact"
                    onClick={() => setMenuOpen(false)}
                    className="block border-b border-bone/10 py-5 text-[26px] leading-none font-light tracking-[0.14em] text-bone uppercase transition-colors duration-300 hover:text-bone/55"
                  >
                    Contact
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    onClick={() => setMenuOpen(false)}
                    className="block border-b border-bone/10 py-5 text-[26px] leading-none font-light tracking-[0.14em] text-bone uppercase transition-colors duration-300 hover:text-bone/55"
                  >
                    Contact
                  </Link>
                )}
              </li>
            </ul>
            <ul className="mt-6 grid grid-cols-3 gap-2.5">
              {[
                ...socials.map((social) => ({
                  label: social.label,
                  href: social.href,
                  external: true,
                })),
                { label: "Email", href: `mailto:${contactEmail}`, external: false },
              ].map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={social.external ? "_blank" : undefined}
                    rel={social.external ? "noreferrer" : undefined}
                    className="flex items-center justify-center min-h-11 border border-bone/20 px-1 py-3 text-[11px] tracking-[0.06em] sm:text-xs sm:tracking-[0.16em] text-bone/80 uppercase transition-colors duration-300 hover:border-bone hover:bg-bone hover:text-espresso"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
            {home ? (
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-4 flex items-center justify-center gap-2 bg-bone py-4 text-[12px] tracking-[0.24em] text-espresso uppercase"
              >
                Start a Project <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="mt-4 flex items-center justify-center gap-2 bg-bone py-4 text-[12px] tracking-[0.24em] text-espresso uppercase"
              >
                Start a Project <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </nav>
        )}
      </header>
    </>
  );
}

const footerLinks = [
  ["/work", "Work"],
  ["/services", "Services"],
  ["/about", "About"],
  ["/contact", "Contact"],
] as const;

function SiteFooter() {
  return (
    <footer className="border-t border-bone/10 bg-espresso py-6 text-bone/75 lg:py-8">
      <div className="mx-auto grid max-w-[1440px] gap-x-6 gap-y-3 px-5 text-[11px] tracking-[0.09em] uppercase sm:text-xs sm:tracking-[0.14em] md:grid-cols-[1fr_auto] md:items-center md:px-10 lg:grid-cols-[1fr_auto_1fr]">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center gap-2.5 text-xs font-medium tracking-[0.3em] text-bone/80 transition-colors hover:text-bone"
        >
          <img
            src={logoMark}
            alt=""
            width={24}
            height={24}
            loading="lazy"
            decoding="async"
            className="h-6 w-6 shrink-0 object-contain opacity-90"
          />
          <span>VR ArchiTechs</span>
        </Link>
        <nav className="flex flex-wrap gap-x-3 sm:gap-x-6 md:justify-center" aria-label="Footer">
          {footerLinks.map(([to, label]) => (
            <Link
              key={label}
              to={to}
              className="inline-flex min-h-11 items-center transition-colors hover:text-bone"
            >
              {label}
            </Link>
          ))}
        </nav>
        <span className="text-balance md:col-span-2 lg:col-span-1 lg:text-right">
          © {new Date().getFullYear()} VR ArchiTechs · Gandhinagar
        </span>
      </div>
    </footer>
  );
}

type SiteLayoutProps = {
  children: ReactNode;
  home?: boolean;
};

export function SiteLayout({ children, home = false }: SiteLayoutProps) {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <Cursor />
      <SiteHeader home={home} />
      <main className="flex-1 has-[#contact:only-child]:grid">{children}</main>
      <SiteFooter />
    </div>
  );
}
