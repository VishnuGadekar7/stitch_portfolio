import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolioData';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = SOCIAL_LINKS.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <footer id="contact" className="py-section-sm bg-surface">
      <div className="max-w-7xl mx-auto px-page-margin-mobile sm:px-8 lg:px-page-margin-desktop flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
        <div>
          <h2 className="font-headline text-headline-md text-on-surface text-balance">
            Let&apos;s build reliable systems together.
          </h2>
          <div className="mt-gutter-xs flex flex-wrap items-center gap-x-gutter-sm gap-y-1 font-mono text-mono-sm text-text-muted tabular-nums">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 hover:text-cream transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              aria-label="Copy email address to clipboard"
            >
              <span>{SOCIAL_LINKS.email}</span>
              {copied ? (
                <span className="inline-flex items-center gap-1 text-success text-label-sm">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </span>
              ) : (
                <Copy className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
              )}
            </button>
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span>{SOCIAL_LINKS.phone}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm sm:gap-gutter-md">
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] inline-flex items-center justify-center rounded border border-outline bg-surface-container-low px-gutter-md py-gutter-sm font-label text-label-lg text-on-surface-container-low hover:border-accent transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            GitHub
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] inline-flex items-center justify-center rounded border border-outline bg-surface-container-low px-gutter-md py-gutter-sm font-label text-label-lg text-on-surface-container-low hover:border-accent transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            LinkedIn
          </a>
          <a
            href={SOCIAL_LINKS.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] inline-flex items-center justify-center rounded border border-outline bg-surface-container-low px-gutter-md py-gutter-sm font-label text-label-lg text-on-surface-container-low hover:border-accent transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            LeetCode
          </a>
        </div>
      </div>
    </footer>
  );
}
