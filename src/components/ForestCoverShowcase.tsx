import { useEffect, useState } from 'react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import {
  PORTFOLIO_ASSETS,
  SEGMENTATION_MODELS,
  SOCIAL_LINKS,
} from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

export function ForestCoverShowcase() {
  const [selectedModelId, setSelectedModelId] = useState(SEGMENTATION_MODELS[0].id);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeModel =
    SEGMENTATION_MODELS.find((m) => m.id === selectedModelId) ?? SEGMENTATION_MODELS[0];

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxOpen]);

  return (
    <>
      <article className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
        {/* Left: Wide Satellite Change-Map Visual */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="group text-left rounded-md border border-outline bg-surface-container-low overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-label="Inspect full-resolution satellite change-detection segmentation map"
          >
            <div className="flex flex-wrap items-center justify-between gap-gutter-xs px-gutter-md py-gutter-sm border-b border-outline-subtle bg-surface">
              <span className="font-mono text-label-sm text-text-secondary">
                SATELLITE CHANGE-MAP INFERENCE · ISRO PRESENTATION
              </span>
              <span className="inline-flex items-center gap-gutter-xs font-mono text-label-sm text-accent tabular-nums">
                <span>
                  {activeModel.name} · {activeModel.accuracy.toFixed(1)}% Acc
                </span>
                <Maximize2 className="h-3.5 w-3.5 opacity-70 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
              </span>
            </div>
            <div className="relative overflow-hidden">
              <ResilientImage
                src={PORTFOLIO_ASSETS.forestMap}
                alt="Satellite semantic segmentation change map showing forest canopy and highlighted deforestation zones"
                fallbackTitle="Satellite Change-Detection Map"
                fallbackSubtitle="TransUNet · 96.0% Accuracy"
                className="w-full h-56 sm:h-80 lg:h-[340px] object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
          </button>
        </div>

        {/* Right: Narrative + Interactive Model Benchmark */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-sm font-mono text-label-sm tabular-nums">
            <span className="text-accent">02 · 2025–26</span>
            <span className="text-text-muted">· Earth Observation AI</span>
          </div>

          <h3 className="font-headline text-headline-md text-on-canvas">
            Forest Cover Monitoring
          </h3>

          <p className="font-body text-body-md text-text-secondary">
            End-to-end semantic segmentation platform built for ISRO faculty presentation: upload satellite imagery to a FastAPI inference backend and receive pixel-level forest loss and gain metrics.
          </p>

          {/* Interactive Model Benchmark Selector */}
          <div className="rounded border border-outline-subtle bg-surface-container-low p-gutter-md flex flex-col gap-gutter-sm">
            <span className="font-mono text-label-sm text-text-muted">
              PYTORCH MODEL BENCHMARK
            </span>

            <div className="flex flex-col gap-gutter-xs" role="tablist" aria-label="PyTorch segmentation models">
              {SEGMENTATION_MODELS.map((model) => {
                const isSelected = model.id === activeModel.id;
                return (
                  <button
                    key={model.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedModelId(model.id)}
                    className={`w-full text-left rounded-sm px-gutter-sm py-gutter-xs transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent ${
                      isSelected ? 'bg-surface-container' : 'hover:bg-surface'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-mono-sm tabular-nums mb-1">
                      <span className={isSelected ? 'text-accent' : 'text-text-secondary'}>
                        {model.name}
                      </span>
                      <span className={isSelected ? 'text-accent' : 'text-text-muted'}>
                        {model.accuracy.toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-surface overflow-hidden">
                      <div
                        className={`h-2 rounded-full transition-all duration-200 ${model.widthClass} ${
                          isSelected ? 'bg-accent' : 'bg-outline'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="border-t border-outline-subtle pt-gutter-sm">
              <p className="font-body text-label-sm text-text-secondary leading-relaxed">
                {activeModel.summary}
              </p>
              <p className="font-mono text-label-sm text-text-muted mt-1">{activeModel.role}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-xs font-mono text-label-sm text-text-muted">
            <span>PyTorch</span>
            <span aria-hidden="true">·</span>
            <span>FastAPI</span>
            <span aria-hidden="true">·</span>
            <span>OpenCV</span>
            <span aria-hidden="true">·</span>
            <span>Next.js</span>
          </div>

          <a
            href={SOCIAL_LINKS.forestRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-accent hover:underline whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span>Explore segmentation repo</span>
            <ArrowUpRight className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>
        </div>
      </article>

      {/* Fullscreen Lightbox Viewer */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Forest Cover Monitoring segmentation map viewer"
          className="fixed inset-0 z-50 bg-night-canvas/95 flex items-center justify-center p-gutter-md sm:p-gutter-xl"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative w-full max-w-5xl rounded-md border border-outline bg-surface overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-gutter-md px-gutter-md py-gutter-sm border-b border-outline-subtle">
              <div className="flex flex-wrap items-center gap-gutter-sm font-mono text-label-sm">
                <span className="text-cream">Forest Cover Monitoring</span>
                <span className="text-text-muted">·</span>
                <span className="text-accent tabular-nums">
                  {activeModel.name} ({activeModel.accuracy.toFixed(1)}% Acc)
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close image viewer"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-sm text-cream hover:bg-surface-container cursor-pointer focus-visible:outline-2 focus-visible:outline-accent"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <ResilientImage
              src={PORTFOLIO_ASSETS.forestMap}
              alt="Full-resolution satellite semantic segmentation change map showing forest canopy and highlighted deforestation zones"
              fallbackTitle="Satellite Change-Detection Map"
              fallbackSubtitle="ISRO Faculty Presentation"
              className="w-full max-h-[75vh] object-contain bg-night-canvas"
            />
          </div>
        </div>
      )}
    </>
  );
}
