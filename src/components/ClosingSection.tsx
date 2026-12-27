import { memo } from 'react';
import { Instagram, MapPin, MessageSquare } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/arvoLogic';
import { ArvoLogo, BlurFocusReveal, SectionEyebrow, WhatsAppIcon } from './BrandVisuals';

const CLOSING_WHATSAPP_URL = buildWhatsAppUrl(SITE_CONFIG.closing.whatsappMessage);
const FLOATING_WHATSAPP_URL = buildWhatsAppUrl(SITE_CONFIG.brand.defaultWhatsappMessage);

export const ClosingSection = memo(function ClosingSection() {
  const { eyebrow, title, cta } = SITE_CONFIG.closing;

  return (
    <>
      <footer
        id="encerramento"
        className="relative scroll-mt-20 overflow-x-clip border-t border-white/[0.08] bg-[#050505] pb-20 pt-14 sm:scroll-mt-24 sm:pb-16 sm:pt-32"
      >
        {/* Soft chrome glow behind closing CTA */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-16 h-[320px] w-[620px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.09)_0%,transparent_72%)] blur-2xl sm:blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <BlurFocusReveal>
              <SectionEyebrow
                icon={<MessageSquare className="h-3.5 w-3.5" />}
                label={eyebrow}
              />
            </BlurFocusReveal>

            <BlurFocusReveal delayMs={90}>
              <h2 className="mt-4 text-[32px] font-semibold leading-[1.04] tracking-[-0.04em] text-chrome sm:mt-6 sm:text-[54px] lg:text-[68px]">
                {title}
              </h2>
            </BlurFocusReveal>

            <BlurFocusReveal delayMs={180}>
              <div className="mt-6 flex justify-center sm:mt-9">
                <a
                  href={CLOSING_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center gap-3 whitespace-nowrap rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#050505] shadow-[0_18px_48px_-12px_rgba(255,255,255,0.38)] transition-[background-color,transform] duration-150 hover:bg-[#E4E4E7] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:min-h-[56px] sm:px-8 sm:py-4 sm:text-base"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>{cta}</span>
                </a>
              </div>
            </BlurFocusReveal>
          </div>

          {/* Minimal footer metadata row */}
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-[#A1A1AA] sm:mt-20 sm:flex-row sm:gap-5 sm:pt-8">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 sm:gap-x-5 sm:gap-y-2">
              <a
                href="#topo"
                aria-label="ARVO — Topo"
                className="inline-flex min-h-[36px] items-center sm:min-h-[40px]"
              >
                <ArvoLogo className="h-5 w-auto sm:h-6" />
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {SITE_CONFIG.brand.city}
              </span>
              <a
                href={SITE_CONFIG.brand.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1.5 text-[#D4D4D8] hover:text-white sm:min-h-[40px]"
              >
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                {SITE_CONFIG.brand.instagramHandle}
              </a>
              <a
                href={CLOSING_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1.5 text-[#D4D4D8] hover:text-white sm:min-h-[40px]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                {SITE_CONFIG.brand.whatsappDisplay}
              </a>
            </div>

            <nav aria-label="Links do rodapé" className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
              {SITE_CONFIG.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="inline-flex min-h-[34px] items-center transition-colors hover:text-white sm:min-h-[36px]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Giant metallic ARVO display wordmark */}
          <div className="mt-7 pt-2 sm:mt-10 sm:pt-4">
            <ArvoLogo
              variant="giant"
              className="mx-auto block h-auto w-full max-w-5xl select-none opacity-92"
            />
          </div>
        </div>
      </footer>

      {/* Compact safe-area floating WhatsApp button */}
      <a
        href={FLOATING_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a ARVO no WhatsApp"
        className="fixed right-4 z-30 inline-flex h-12 items-center gap-2 rounded-full border border-white/15 bg-[#121214]/92 px-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(0,0,0,0.7)] backdrop-blur-md transition-[background-color,border-color,transform] hover:border-white/30 hover:bg-[#1B1B1F] active:scale-95 sm:right-6 sm:px-4 md:shadow-[0_14px_36px_rgba(0,0,0,0.75)] md:backdrop-blur-xl"
        style={{ bottom: 'max(1rem, env(safe-area-inset-bottom))' }}
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
      </a>
    </>
  );
});
