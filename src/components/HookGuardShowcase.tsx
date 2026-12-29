import { useState } from 'react';
import { ArrowUpRight, Send, RotateCcw, Power, X } from 'lucide-react';
import {
  INITIAL_WEBHOOK_EVENTS,
  SOCIAL_LINKS,
  TEST_WEBHOOK_TEMPLATES,
  type WebhookEvent,
} from '../data/portfolioData';

export function HookGuardShowcase() {
  const [outage, setOutage] = useState(false);
  const [events, setEvents] = useState<WebhookEvent[]>(INITIAL_WEBHOOK_EVENTS);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [templateIdx, setTemplateIdx] = useState(0);

  const queuedCount = events.filter((ev) => ev.status === 'queued').length;
  const selectedEvent = events.find((ev) => ev.id === selectedEventId) ?? null;

  const formatNow = () => {
    const now = new Date();
    return now.toTimeString().slice(0, 8);
  };

  const handleToggleOutage = () => {
    if (outage) {
      // Restore target server: drain all queued events safely with retry delivery
      setOutage(false);
      setEvents((prev) =>
        prev.map((ev) =>
          ev.status === 'queued'
            ? {
                ...ev,
                status: 'retried',
                attempts: ev.attempts + 1,
                latencyMs: 18,
                statusText: `RETRY #${ev.attempts + 1} -> 200`,
              }
            : ev,
        ),
      );
    } else {
      setOutage(true);
    }
  };

  const handleSendTestEvent = () => {
    const template = TEST_WEBHOOK_TEMPLATES[templateIdx % TEST_WEBHOOK_TEMPLATES.length];
    const nextId = `evt_${Math.floor(100000 + Math.random() * 899999).toString(16)}`;
    const newEvent: WebhookEvent = outage
      ? {
          id: nextId,
          provider: template.provider,
          eventType: template.eventType,
          status: 'queued',
          statusText: '503 -> QUEUED',
          attempts: 1,
          latencyMs: null,
          timestamp: formatNow(),
          payload: { ...template.payload, target_status: 'unreachable_503' },
        }
      : {
          id: nextId,
          provider: template.provider,
          eventType: template.eventType,
          status: 'delivered',
          statusText: `200 OK (${11 + (templateIdx * 3) % 9}ms)`,
          attempts: 1,
          latencyMs: 11 + (templateIdx * 3) % 9,
          timestamp: formatNow(),
          payload: { ...template.payload, target_status: 'healthy_200' },
        };

    setEvents((prev) => [newEvent, ...prev].slice(0, 5));
    setTemplateIdx((i) => i + 1);
  };

  const handleReset = () => {
    setOutage(false);
    setEvents(INITIAL_WEBHOOK_EVENTS);
    setSelectedEventId(null);
  };

  const statusColorClass = (status: WebhookEvent['status']) => {
    if (status === 'delivered') return 'text-success';
    if (status === 'retried') return 'text-accent';
    return 'text-error';
  };

  return (
    <article className="rounded-md border border-outline-subtle bg-surface-container-low p-gutter-md sm:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
      {/* Left Narrative Column */}
      <div className="lg:col-span-5 flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm font-mono text-label-sm tabular-nums">
            <span className="text-accent">01 · 2026</span>
            <span className="text-text-muted">· Webhook Reliability Platform</span>
          </div>
          <span
            className={`lg:hidden rounded px-gutter-sm py-gutter-xs font-mono text-label-sm whitespace-nowrap ${
              outage ? 'bg-error text-on-error' : 'bg-success text-on-success'
            }`}
          >
            {outage ? 'QUEUING' : '200 OK'}
          </span>
        </div>

        <h3 className="font-headline text-headline-md text-on-surface-container-low">
          HookGuard
        </h3>

        <dl className="flex flex-col gap-gutter-md">
          <div>
            <dt className="font-mono text-label-sm text-text-muted mb-gutter-xs">PROBLEM</dt>
            <dd className="font-body text-body-md text-text-secondary">
              Webhook providers drop events or fail silently when customer servers crash, sleep, or redeploy.
            </dd>
          </div>
          <div>
            <dt className="font-mono text-label-sm text-text-muted mb-gutter-xs">WHAT I BUILT</dt>
            <dd className="font-body text-body-md text-on-surface-container-low">
              A resilient proxy layer between Razorpay, Stripe, and GitHub and the target server—queuing payloads, retrying automatically on downtime, and streaming live delivery state.
            </dd>
          </div>
          <div>
            <dt className="font-mono text-label-sm text-accent mb-gutter-xs">RESULT</dt>
            <dd className="font-body text-body-md text-on-surface-container-low">
              Zero dropped webhooks across simulated server crashes with real-time Socket.io status visibility.
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center gap-gutter-xs text-label-sm font-mono text-text-muted pt-gutter-xs">
          <span>Next.js</span>
          <span aria-hidden="true">·</span>
          <span>React.js</span>
          <span aria-hidden="true">·</span>
          <span>Socket.io</span>
          <span aria-hidden="true">·</span>
          <span>Proxy Queue</span>
        </div>

        <div className="pt-gutter-xs">
          <a
            href={SOCIAL_LINKS.hookGuardRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-accent hover:underline whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span>Inspect HookGuard repository</span>
            <ArrowUpRight className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Right Interactive Event Trace Console */}
      <div className="lg:col-span-7 rounded border border-outline bg-surface p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-subtle pb-gutter-sm">
          <span className="font-mono text-label-sm text-text-secondary">
            LIVE DELIVERY LEDGER · PROXY → TARGET
          </span>
          <span
            className={`rounded px-gutter-sm py-gutter-xs font-mono text-label-sm tabular-nums whitespace-nowrap ${
              outage ? 'bg-error text-on-error' : 'bg-success text-on-success'
            }`}
          >
            {outage ? `BUFFERING · ${queuedCount} QUEUED` : 'WORKER ACTIVE'}
          </span>
        </div>

        {/* Interactive Simulator Controls */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <button
              id="sim-toggle-btn"
              type="button"
              onClick={handleToggleOutage}
              className={`min-h-[38px] inline-flex items-center gap-gutter-xs rounded-sm border px-gutter-md py-1.5 font-label text-label-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                outage
                  ? 'border-success bg-success/10 text-success hover:bg-success/20'
                  : 'border-error/70 bg-surface-container-low text-cream hover:border-error'
              }`}
            >
              <Power className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{outage ? 'Restore target server' : 'Simulate server outage'}</span>
            </button>

            <button
              type="button"
              onClick={handleSendTestEvent}
              className="min-h-[38px] inline-flex items-center gap-gutter-xs rounded-sm border border-outline bg-surface-container-low px-gutter-md py-1.5 font-label text-label-sm text-cream whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Send className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>Send test webhook</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset delivery ledger"
            className="min-h-[38px] inline-flex items-center gap-1 rounded-sm px-gutter-sm py-1.5 font-mono text-label-sm text-text-muted hover:text-cream whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        {/* Ledger Rows */}
        <div className="flex flex-col gap-gutter-sm font-mono text-mono-sm tabular-nums">
          {events.map((ev) => {
            const isSelected = selectedEventId === ev.id;
            return (
              <button
                key={ev.id}
                type="button"
                onClick={() => setSelectedEventId(isSelected ? null : ev.id)}
                className={`w-full text-left grid grid-cols-12 gap-gutter-xs sm:gap-gutter-sm items-center rounded px-gutter-sm sm:px-gutter-md py-gutter-sm transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent ${
                  isSelected
                    ? 'bg-surface-container border border-accent'
                    : 'bg-surface-container-low border border-transparent hover:border-outline'
                }`}
              >
                <span className="hidden sm:inline col-span-3 text-text-muted truncate">{ev.id}</span>
                <span className="col-span-3 sm:col-span-2 text-on-surface truncate">
                  {ev.provider}
                </span>
                <span className="col-span-5 sm:col-span-4 text-text-secondary truncate">
                  {ev.eventType}
                </span>
                <span className={`col-span-4 sm:col-span-3 text-right whitespace-nowrap text-label-sm sm:text-mono-sm ${statusColorClass(ev.status)}`}>
                  {ev.statusText}
                </span>
              </button>
            );
          })}
        </div>

        {/* Expandable Payload Inspector */}
        {selectedEvent && (
          <div className="rounded border border-outline bg-surface-container-low p-gutter-md flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-gutter-sm border-b border-outline-subtle pb-gutter-xs">
              <span className="font-mono text-label-sm text-accent tabular-nums">
                {selectedEvent.id} · {selectedEvent.provider} · {selectedEvent.attempts} attempt{selectedEvent.attempts > 1 ? 's' : ''} · {selectedEvent.timestamp}
              </span>
              <button
                type="button"
                onClick={() => setSelectedEventId(null)}
                aria-label="Close payload inspector"
                className="p-1 text-text-muted hover:text-cream cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
            <pre className="font-mono text-label-sm text-text-secondary overflow-x-auto leading-relaxed">
              {JSON.stringify(selectedEvent.payload, null, 2)}
            </pre>
          </div>
        )}

        {/* Sequence Diagram Strip */}
        <svg
          viewBox="0 0 600 96"
          className="w-full h-auto mt-gutter-xs"
          role="img"
          aria-label="Sequence flow from Provider to HookGuard Queue to Retry Worker to Target Server"
        >
          <rect x="8" y="20" width="116" height="56" rx="6" fill="#241E1A" stroke="#3B322B" />
          <text x="22" y="45" fill="#F6E4C2" fontFamily="Red Hat Mono, monospace" fontSize="11">
            1. Provider
          </text>
          <text x="22" y="62" fill="#C4B49A" fontFamily="Red Hat Mono, monospace" fontSize="10">
            POST /hook
          </text>

          <line x1="124" y1="48" x2="164" y2="48" stroke="#D49854" strokeWidth="2" className="animate-packet" />
          <rect x="164" y="20" width="128" height="56" rx="6" fill="#14100E" stroke="#D49854" />
          <text x="178" y="45" fill="#D49854" fontFamily="Red Hat Mono, monospace" fontSize="11">
            2. Proxy Queue
          </text>
          <text x="178" y="62" fill="#EADDC2" fontFamily="Red Hat Mono, monospace" fontSize="10">
            {outage ? `${queuedCount} buffered` : 'ACK 202 fast'}
          </text>

          <line x1="292" y1="48" x2="332" y2="48" stroke="#D49854" strokeWidth="2" className="animate-packet" />
          <rect x="332" y="20" width="124" height="56" rx="6" fill="#241E1A" stroke="#3B322B" />
          <text x="346" y="45" fill="#F6E4C2" fontFamily="Red Hat Mono, monospace" fontSize="11">
            3. Retry Loop
          </text>
          <text x="346" y="62" fill="#C4B49A" fontFamily="Red Hat Mono, monospace" fontSize="10">
            backoff 2^n
          </text>

          <line
            id="egress-pulse"
            x1="456"
            y1="48"
            x2="496"
            y2="48"
            stroke={outage ? '#EE5A43' : '#7BDCB5'}
            strokeWidth="2"
            className="animate-packet"
          />
          <rect
            id="server-box"
            x="496"
            y="20"
            width="96"
            height="56"
            rx="6"
            fill="#241E1A"
            stroke={outage ? '#EE5A43' : '#7BDCB5'}
          />
          <text
            x="510"
            y="43"
            fill={outage ? '#EE5A43' : '#7BDCB5'}
            fontFamily="Red Hat Mono, monospace"
            fontSize="11"
          >
            4. Server
          </text>
          <rect
            id="server-pill"
            x="505"
            y="50"
            width="78"
            height="18"
            rx="3"
            fill={outage ? '#EE5A43' : '#7BDCB5'}
          />
          <text
            id="server-status-text"
            x="544"
            y="62"
            textAnchor="middle"
            fill="#0E0A09"
            fontFamily="Red Hat Mono, monospace"
            fontSize="9"
            fontWeight="500"
          >
            {outage ? '503 · QUEUED' : '200 OK · 14ms'}
          </text>
        </svg>

        <div className="flex items-center justify-between text-label-sm font-mono text-text-muted tabular-nums">
          <span id="metric-queue">
            {outage
              ? `${queuedCount} event${queuedCount === 1 ? '' : 's'} buffered safely`
              : 'At-least-once · 0 lost'}
          </span>
          <span className="hidden sm:inline">Click any row to inspect payload</span>
        </div>
      </div>
    </article>
  );
}
