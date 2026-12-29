import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  SOCIAL_LINKS,
  SOPHYRA_STAGES,
  TWO_WIN_STAGES,
} from '../data/portfolioData';

export function TwoWinShowcase() {
  const [activeStageId, setActiveStageId] = useState(TWO_WIN_STAGES[2].id);
  const activeStage =
    TWO_WIN_STAGES.find((stage) => stage.id === activeStageId) ?? TWO_WIN_STAGES[0];

  return (
    <article className="rounded-md border border-outline-subtle bg-surface-container-low p-gutter-md sm:p-gutter-xl flex flex-col gap-gutter-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div>
          <div className="flex flex-wrap items-center gap-gutter-sm font-mono text-label-sm tabular-nums mb-gutter-xs">
            <span className="text-accent">03 · 2025–26</span>
            <span className="text-text-muted">· IEEE Paper (Sep 2026)</span>
          </div>
          <h3 className="font-headline text-headline-md text-on-surface-container-low">
            2Win — Preventive Healthcare Digital Twin
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-xs font-mono text-label-sm text-text-muted">
          <span>ESP32</span>
          <span aria-hidden="true">·</span>
          <span>MQTT</span>
          <span aria-hidden="true">·</span>
          <span>Random Forest</span>
          <span aria-hidden="true">·</span>
          <span>React.js</span>
        </div>
      </div>

      {/* Horizontal Hardware -> Cloud Interactive Pipeline Diagram */}
      <div className="rounded border border-outline bg-surface p-gutter-md flex flex-col gap-gutter-md">
        {/* Desktop Interactive SVG */}
        <svg
          viewBox="0 0 1000 110"
          className="hidden sm:block w-full h-auto"
          role="img"
          aria-label="ESP32 wearable sensors streaming via MQTT broker to cloud ingestion and ML disease risk models"
        >
          {TWO_WIN_STAGES.map((stage, index) => {
            const x = 12 + index * 260;
            const width = index === 3 ? 196 : 200;
            const isActive = stage.id === activeStageId;
            const strokeColor = isActive
              ? stage.accent === 'mint'
                ? '#7BDCB5'
                : '#D49854'
              : stage.accent === 'mint'
                ? '#7BDCB5'
                : '#3B322B';
            const fillColor = isActive ? '#14100E' : '#241E1A';
            const stepColor = stage.accent === 'mint' ? '#7BDCB5' : '#D49854';

            return (
              <g key={stage.id}>
                {index > 0 && (
                  <line
                    x1={x - 60}
                    y1="55"
                    x2={x}
                    y2="55"
                    stroke={index === 3 ? '#7BDCB5' : '#D49854'}
                    strokeWidth="2"
                    className="animate-packet"
                  />
                )}
                <g
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveStageId(stage.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveStageId(stage.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                  aria-label={`Inspect ${stage.label} layer`}
                >
                  <rect
                    x={x}
                    y="18"
                    width={width}
                    height="74"
                    rx="6"
                    fill={fillColor}
                    stroke={strokeColor}
                    strokeWidth={isActive ? '2' : '1'}
                  />
                  <text x={x + 16} y="45" fill={stepColor} fontFamily="Red Hat Mono, monospace" fontSize="11">
                    {stage.step}
                  </text>
                  <text
                    x={x + 16}
                    y="66"
                    fill="#F6E4C2"
                    fontFamily="Instrument Sans, sans-serif"
                    fontSize="14"
                    fontWeight="600"
                  >
                    {stage.label}
                  </text>
                  <text
                    x={x + 16}
                    y="82"
                    fill={isActive ? '#EADDC2' : '#C4B49A'}
                    fontFamily="Red Hat Mono, monospace"
                    fontSize="10"
                  >
                    {stage.sublabel}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>

        {/* Mobile Compact Pipeline Strip */}
        <div className="sm:hidden grid grid-cols-2 gap-gutter-xs">
          {TWO_WIN_STAGES.map((stage) => {
            const isActive = stage.id === activeStageId;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStageId(stage.id)}
                className={`text-left rounded-sm border px-gutter-sm py-gutter-sm font-mono text-label-sm cursor-pointer transition-colors duration-150 ${
                  isActive
                    ? 'border-accent bg-surface-container text-cream'
                    : 'border-outline bg-surface-container-low text-text-secondary'
                }`}
              >
                {stage.label}
              </button>
            );
          })}
        </div>

        {/* Selected Stage Context Line */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-md border-t border-outline-subtle pt-gutter-sm">
          <span className="font-mono text-label-sm text-accent whitespace-nowrap shrink-0">
            {activeStage.step}
          </span>
          <p className="font-body text-label-sm text-text-secondary leading-relaxed">
            {activeStage.detail}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl">
        <div className="lg:col-span-6">
          <p className="font-mono text-label-sm text-text-muted mb-gutter-xs">ARCHITECTURE</p>
          <p className="font-body text-body-md text-text-secondary">
            Built an ESP32 → MQTT → cloud ingestion pipeline streaming real-time heart rate, SpO2, sleep, and activity into a digital-twin dashboard with Random Forest and neural-network early risk alerts.
          </p>
        </div>
        <div className="lg:col-span-6">
          <p className="font-mono text-label-sm text-accent mb-gutter-xs">PUBLICATION</p>
          <p className="font-body text-body-md text-on-surface-container-low">
            Co-authored IEEE paper:{' '}
            <span className="italic">
              Digital Twin Framework for Early Disease Prediction Using ESP32 Wearables
            </span>{' '}
            (Sep 2026).
          </p>
        </div>
      </div>
    </article>
  );
}

export function SophyraShowcase() {
  const [activeStageId, setActiveStageId] = useState(SOPHYRA_STAGES[1].id);
  const activeStage =
    SOPHYRA_STAGES.find((stage) => stage.id === activeStageId) ?? SOPHYRA_STAGES[0];

  return (
    <article className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
      <div className="lg:col-span-5 flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center gap-gutter-sm font-mono text-label-sm tabular-nums">
          <span className="text-accent">04 · 2025–26</span>
          <span className="text-text-muted">· RECKON 6.0 Finalist</span>
        </div>

        <h3 className="font-headline text-headline-md text-on-canvas">
          SOPHYRA — Adaptive Learning Engine
        </h3>

        <p className="font-body text-body-md text-text-secondary">
          Built in 24 hours among 1,000+ teams at RECKON 6.0, Jodhpur. Generates personalized courses from a learner&apos;s topic and pace, recalibrating modules via quiz scores and YouTube API recommendations.
        </p>

        <div className="flex flex-wrap items-center gap-gutter-xs font-mono text-label-sm text-text-muted">
          <span>React.js</span>
          <span aria-hidden="true">·</span>
          <span>YouTube API</span>
        </div>

        <a
          href={SOCIAL_LINKS.sophyraRepo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-accent hover:underline whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span>View SOPHYRA source</span>
          <ArrowUpRight className="h-[18px] w-[18px]" aria-hidden="true" />
        </a>
      </div>

      <div className="lg:col-span-7 rounded-md border border-outline-subtle bg-surface-container-low p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <span className="font-mono text-label-sm text-text-muted">ADAPTIVE FEEDBACK LOOP</span>
          <span className="font-mono text-label-sm text-accent tabular-nums">
            1,000+ TEAMS · FINALIST
          </span>
        </div>

        <svg
          viewBox="0 0 600 130"
          className="w-full h-auto"
          role="img"
          aria-label="Adaptive learning loop connecting Topic and Pace to Course Graph, Quiz Score, and YouTube API curation"
        >
          <g
            role="button"
            tabIndex={0}
            onClick={() => setActiveStageId('input')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveStageId('input');
              }
            }}
            className="cursor-pointer focus:outline-none"
          >
            <rect
              x="10"
              y="34"
              width="130"
              height="58"
              rx="6"
              fill={activeStageId === 'input' ? '#14100E' : '#241E1A'}
              stroke={activeStageId === 'input' ? '#D49854' : '#3B322B'}
              strokeWidth={activeStageId === 'input' ? '2' : '1'}
            />
            <text
              x="24"
              y="59"
              fill="#F6E4C2"
              fontFamily="Instrument Sans, sans-serif"
              fontSize="13"
              fontWeight="600"
            >
              Topic + Pace
            </text>
            <text x="24" y="77" fill="#C4B49A" fontFamily="Red Hat Mono, monospace" fontSize="10">
              Learner input
            </text>
          </g>

          <line x1="140" y1="63" x2="180" y2="63" stroke="#D49854" strokeWidth="2" className="animate-packet" />

          <g
            role="button"
            tabIndex={0}
            onClick={() => setActiveStageId('graph')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveStageId('graph');
              }
            }}
            className="cursor-pointer focus:outline-none"
          >
            <rect
              x="180"
              y="34"
              width="145"
              height="58"
              rx="6"
              fill={activeStageId === 'graph' ? '#0E0A09' : '#241E1A'}
              stroke={activeStageId === 'graph' ? '#D49854' : '#3B322B'}
              strokeWidth={activeStageId === 'graph' ? '2' : '1'}
            />
            <text x="194" y="59" fill="#D49854" fontFamily="Red Hat Mono, monospace" fontSize="11">
              Course Graph
            </text>
            <text x="194" y="77" fill="#EADDC2" fontFamily="Red Hat Mono, monospace" fontSize="10">
              Dynamic syllabus
            </text>
          </g>

          <line x1="325" y1="63" x2="365" y2="63" stroke="#D49854" strokeWidth="2" className="animate-packet" />

          <g
            role="button"
            tabIndex={0}
            onClick={() => setActiveStageId('loop')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveStageId('loop');
              }
            }}
            className="cursor-pointer focus:outline-none"
          >
            <rect
              x="365"
              y="34"
              width="220"
              height="58"
              rx="6"
              fill={activeStageId === 'loop' ? '#14100E' : '#241E1A'}
              stroke={activeStageId === 'loop' ? '#D49854' : '#3B322B'}
              strokeWidth={activeStageId === 'loop' ? '2' : '1'}
            />
            <text
              x="380"
              y="59"
              fill="#F6E4C2"
              fontFamily="Instrument Sans, sans-serif"
              fontSize="13"
              fontWeight="600"
            >
              Quiz + YouTube API
            </text>
            <text x="380" y="77" fill="#C4B49A" fontFamily="Red Hat Mono, monospace" fontSize="10">
              Recalibrates next module
            </text>
          </g>

          <path
            d="M 475 92 C 475 120, 252 120, 252 92"
            fill="none"
            stroke="#D49854"
            strokeWidth="1.5"
            className="animate-packet"
          />
        </svg>

        <div className="border-t border-outline-subtle pt-gutter-sm flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-md">
          <span className="font-mono text-label-sm text-accent whitespace-nowrap shrink-0">
            {activeStage.step}
          </span>
          <p className="font-body text-label-sm text-text-secondary leading-relaxed">
            {activeStage.detail}
          </p>
        </div>
      </div>
    </article>
  );
}
