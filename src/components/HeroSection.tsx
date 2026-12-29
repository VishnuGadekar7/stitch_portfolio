import { ArrowRight } from 'lucide-react';
import { PORTFOLIO_ASSETS, SOCIAL_LINKS } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onInspectSystems: () => void;
}

export function HeroSection({ onInspectSystems }: HeroSectionProps) {
  return (
    <section className="relative border-b border-outline-subtle bg-canvas dark:bg-night-canvas transition-colors duration-150 overflow-hidden">
      {/* Desktop Hero (two-column editorial composition) */}
      <div className="hidden lg:block max-w-7xl mx-auto pl-page-margin-desktop">
        <div className="grid grid-cols-12 gap-gutter-md items-end min-h-[620px]">
          {/* Left Column: Giant 2-Line Headline + Intro + Sharp Cream & Outlined CTAs */}
          <div className="col-span-6 flex flex-col gap-gutter-lg py-16 pr-gutter-lg z-10">
            <h1 className="font-display text-display-lg text-cream text-balance">
              Every event
              <br />
              gets delivered.
            </h1>

            <p className="font-title text-title-lg text-on-canvas text-pretty max-w-lg">
              Vishnu Gadekar. Forward Deployed Engineer in Pune.
            </p>

            <p className="font-body text-body-lg text-text-secondary text-pretty max-w-md">
              I build reliable APIs, webhook proxies, real-time data pipelines, and applied PyTorch systems end to end. When an event fires, it arrives.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  onInspectSystems();
                }}
                className="inline-flex items-center justify-center gap-gutter-sm rounded-sm bg-cream px-gutter-lg py-gutter-md font-label text-label-lg text-on-cream whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>Inspect shipped systems</span>
                <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>

              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm rounded-sm border border-cream bg-transparent px-gutter-lg py-gutter-md font-label text-label-lg text-cream whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Portrait under Pendant Lamp + Floating Cream Callout */}
          <div className="col-span-6 relative flex flex-col justify-end items-end self-stretch">
            <div className="relative w-full h-full flex items-end justify-end">
              <ResilientImage
                src={PORTFOLIO_ASSETS.portrait}
                alt="Editorial portrait of Vishnu Gadekar in a navy blazer at a wooden desk with a rotary phone under a warm pendant lamp"
                fallbackTitle="Vishnu Gadekar"
                fallbackSubtitle="Forward Deployed Engineer · Pune"
                className="w-full h-full min-h-[540px] max-h-[620px] block object-cover object-top"
              />
              {/* Seamless Edge Blends into Forest / Night Canvas */}
              <div
                className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-canvas dark:from-night-canvas via-canvas/40 dark:via-night-canvas/50 to-transparent transition-colors duration-150"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-canvas/60 dark:from-night-canvas/80 to-transparent transition-colors duration-150"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-canvas/40 dark:from-night-canvas/70 to-transparent transition-colors duration-150"
                aria-hidden="true"
              />
              {/* Floating Cream Callout */}
              <div className="absolute bottom-gutter-lg left-1/2 -translate-x-1/2 z-10">
                <span className="inline-block rounded-sm bg-cream px-gutter-md py-gutter-xs font-label text-label-lg text-on-cream whitespace-nowrap shadow-sm">
                  Events don&apos;t die here.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Hero (Headline + Portrait on canvas, Lead-in + CTAs + Bio on surface below) */}
      <div className="lg:hidden">
        <div className="bg-canvas dark:bg-night-canvas pt-gutter-lg transition-colors duration-150">
          <div className="px-page-margin-mobile sm:px-8">
            <h1 className="font-display text-display-lg-mobile sm:text-[48px] sm:leading-[52px] text-cream text-balance">
              Every event
              <br />
              gets delivered.
            </h1>
          </div>

          <div className="relative mt-gutter-sm">
            <ResilientImage
              src={PORTFOLIO_ASSETS.portrait}
              alt="Editorial portrait of Vishnu Gadekar in a navy blazer at a wooden desk with a rotary phone under a warm pendant lamp"
              fallbackTitle="Vishnu Gadekar"
              fallbackSubtitle="Forward Deployed Engineer · Pune"
              className="w-full h-80 sm:h-[420px] block object-cover object-top"
            />
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-canvas/50 dark:from-night-canvas/70 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-gutter-lg left-page-margin-mobile sm:left-8">
              <span className="inline-block rounded-sm bg-cream px-gutter-md py-gutter-xs font-label text-label-sm text-on-cream whitespace-nowrap">
                Events don&apos;t die here.
              </span>
            </div>
          </div>
        </div>

        <div className="bg-surface px-page-margin-mobile sm:px-8 py-gutter-lg flex flex-col gap-gutter-md">
          <p className="font-title text-title-lg text-on-surface text-pretty">
            Vishnu Gadekar. Forward Deployed Engineer in Pune.
          </p>

          <div className="grid grid-cols-2 gap-gutter-sm sm:max-w-md">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onInspectSystems();
              }}
              className="min-h-[44px] inline-flex items-center justify-center gap-gutter-xs rounded-sm bg-cream px-gutter-md py-gutter-sm font-label text-label-lg text-on-cream whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>Inspect systems</span>
            </a>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center rounded-sm border border-cream px-gutter-md py-gutter-sm font-label text-label-lg text-cream whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>GitHub</span>
            </a>
          </div>

          <p className="font-body text-body-md text-text-secondary text-pretty max-w-xl">
            I build reliable APIs, webhook proxies, real-time data pipelines, and applied PyTorch systems end to end. When an event fires, it arrives.
          </p>
        </div>
      </div>
    </section>
  );
}
