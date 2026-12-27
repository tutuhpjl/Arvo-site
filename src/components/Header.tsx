import { memo, useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/arvoLogic';
import { ArvoLogo, WhatsAppIcon } from './BrandVisuals';

const HEADER_WHATSAPP_HREF = buildWhatsAppUrl(SITE_CONFIG.brand.defaultWhatsappMessage);

export const Header = memo(function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;
    let lastScrolled = window.scrollY > 18;
    setScrolled(lastScrolled);

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const nextScrolled = window.scrollY > 18;
        if (nextScrolled !== lastScrolled) {
          lastScrolled = nextScrolled;
          setScrolled(nextScrolled);
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color] duration-200 ${
          scrolled
            ? 'border-b border-white/[0.08] bg-[#050505]/82 backdrop-blur-md md:backdrop-blur-xl'
            : 'border-b border-transparent bg-[#050505]/40 backdrop-blur-sm md:backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:h-[72px] sm:px-6 lg:px-8">
          {/* Zone 1: Brand mark */}
          <a
            href="#topo"
            aria-label="ARVO — Voltar ao início"
            className="inline-flex min-h-[48px] shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-lg"
          >
            <ArvoLogo className="h-6 w-auto sm:h-7" />
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A1A1AA]"
          >
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 py-2 transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-md"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action (Desktop) / Menu button (Mobile) */}
          <div className="flex items-center shrink-0">
            <a
              href={HEADER_WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#050505] shadow-[0_0_0_1px_rgba(255,255,255,0.18)] transition-[background-color,transform] duration-150 hover:bg-[#E4E4E7] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Falar no WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={menuOpen}
              aria-controls="mobile-fullscreen-menu"
              className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#121214] text-white transition-colors hover:bg-[#1C1C20] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      {menuOpen && (
        <div
          id="mobile-fullscreen-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#050505]/98 px-6 pb-8 pt-4 md:hidden"
        >
          <div>
            <div className="flex h-12 items-center justify-between">
              <a
                href="#topo"
                onClick={() => setMenuOpen(false)}
                aria-label="ARVO — Início"
                className="inline-flex min-h-[48px] items-center"
              >
                <ArvoLogo className="h-6 w-auto" />
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Fechar menu"
                className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#161618] text-white transition-colors hover:bg-white/10 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Menu móvel" className="mt-10 flex flex-col gap-2">
              {SITE_CONFIG.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[54px] items-center justify-between rounded-2xl border border-transparent px-4 text-2xl font-semibold tracking-tight text-white/90 transition-colors hover:border-white/10 hover:bg-[#121214] hover:text-white active:scale-[0.99]"
                >
                  <span>{link.label}</span>
                  <span className="text-sm text-[#71717A]" aria-hidden="true">
                    →
                  </span>
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-4 border-t border-white/10 pt-6">
            <a
              href={HEADER_WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-base font-semibold text-[#050505] transition-transform active:scale-[0.98]"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>Falar no WhatsApp</span>
            </a>
            <p className="text-center text-xs text-[#A1A1AA]">
              {SITE_CONFIG.brand.city} · {SITE_CONFIG.brand.instagramHandle}
            </p>
          </div>
        </div>
      )}
    </>
  );
});
