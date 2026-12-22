import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface NavbarProps {
  brandName: string;
}

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#about', label: 'About' },
];

export function Navbar({ brandName }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#03050A] border-b border-slate-400/15'
          : 'bg-[#04060C]/95 backdrop-blur-sm border-b border-slate-400/10'
      }`}
    >
      <div className="mx-auto mt-0 flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        <a
          href="#top"
          aria-label={brandName}
          className="inline-flex items-center shrink-0 whitespace-nowrap bg-transparent focus-visible:outline-offset-4"
        >
          {!logoError ? (
            <img
              src="/assets/aistudio/obatech_logo.webp"
              alt={brandName}
              width={200}
              height={166}
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-12 w-auto bg-transparent object-contain"
            />
          ) : (
            <span className="font-display text-lg font-bold tracking-tight text-slate-100">
              {brandName}
            </span>
          )}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-slate-100 transition-colors duration-150 whitespace-nowrap shrink-0 py-1 relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-blue-400 after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#1E3A8A] px-5 py-2.5 text-sm font-medium text-slate-50 hover:bg-[#2546A8] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Hire Me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-slate-400/20 text-slate-200 hover:bg-slate-800/60 transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-400/15 bg-[#03050A] px-6 py-5 animate-fade-in">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center text-base font-medium text-slate-300 hover:text-white border-b border-slate-400/10 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-4 flex min-h-[44px] items-center justify-center rounded-lg bg-[#1E3A8A] px-5 py-3 text-sm font-medium text-white hover:bg-[#2546A8] transition-colors"
            >
              Hire Me
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
