export const PORTFOLIO_ASSETS = {
  portrait: '/src/assets/images/vishnu_editorial_portrait_1798560741173.jpg',
  forestMap: '/src/assets/images/forest_segmentation_map_1798560741415.jpg',
} as const;

export const SOCIAL_LINKS = {
  github: 'https://github.com/VishnuGadekar7',
  hookGuardRepo: 'https://github.com/VishnuGadekar7/HookGuard',
  forestRepo: 'https://github.com/VishnuGadekar7/forest-cover-monitoring',
  sophyraRepo: 'https://github.com/VishnuGadekar7/sophyra',
  linkedin: 'https://www.linkedin.com/in/vishnu-gadekar7',
  leetcode: 'https://leetcode.com/u/vishnuGadekar/',
  email: 'vishnugadekar1132@gmail.com',
  phone: '+91 88067 20107',
} as const;

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'top', label: 'Start' },
  { id: 'projects', label: 'Systems' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
];

export type WebhookStatus = 'delivered' | 'retried' | 'queued';

export interface WebhookEvent {
  id: string;
  provider: 'Stripe' | 'Razorpay' | 'GitHub';
  eventType: string;
  status: WebhookStatus;
  statusText: string;
  attempts: number;
  latencyMs: number | null;
  timestamp: string;
  payload: Record<string, string | number | boolean>;
}

export const INITIAL_WEBHOOK_EVENTS: WebhookEvent[] = [
  {
    id: 'evt_94a2c1',
    provider: 'Stripe',
    eventType: 'invoice.paid',
    status: 'delivered',
    statusText: '200 OK (14ms)',
    attempts: 1,
    latencyMs: 14,
    timestamp: '08:14:22',
    payload: {
      event: 'invoice.paid',
      customer_id: 'cus_Q8k2mL',
      amount_paid: 4900,
      currency: 'usd',
      idempotency_key: 'hg_94a2c1',
    },
  },
  {
    id: 'evt_94a1f8',
    provider: 'Razorpay',
    eventType: 'order.paid',
    status: 'retried',
    statusText: 'RETRY #2 -> 200',
    attempts: 2,
    latencyMs: 28,
    timestamp: '08:13:49',
    payload: {
      event: 'order.paid',
      order_id: 'order_P7x1qR',
      amount: 149900,
      currency: 'INR',
      backoff_strategy: 'exponential_2n',
    },
  },
  {
    id: 'evt_94a0d4',
    provider: 'GitHub',
    eventType: 'push.main',
    status: 'queued',
    statusText: '502 -> QUEUED',
    attempts: 1,
    latencyMs: null,
    timestamp: '08:13:11',
    payload: {
      event: 'push',
      ref: 'refs/heads/main',
      repository: 'VishnuGadekar7/HookGuard',
      queued_safely: true,
    },
  },
];

export const TEST_WEBHOOK_TEMPLATES: Omit<WebhookEvent, 'id' | 'status' | 'statusText' | 'attempts' | 'latencyMs' | 'timestamp'>[] = [
  {
    provider: 'Stripe',
    eventType: 'charge.succeeded',
    payload: {
      event: 'charge.succeeded',
      charge_id: 'ch_3Q9xLm',
      amount: 7200,
      currency: 'usd',
      verified_signature: true,
    },
  },
  {
    provider: 'Razorpay',
    eventType: 'payment.captured',
    payload: {
      event: 'payment.captured',
      payment_id: 'pay_R4z8nT',
      amount: 249900,
      currency: 'INR',
      method: 'upi',
    },
  },
  {
    provider: 'GitHub',
    eventType: 'pull_request.merged',
    payload: {
      event: 'pull_request.merged',
      number: 42,
      base_branch: 'main',
      checks_passed: true,
    },
  },
];

export interface SegmentationModel {
  id: string;
  name: string;
  accuracy: number;
  widthClass: string;
  summary: string;
  role: string;
}

export const SEGMENTATION_MODELS: SegmentationModel[] = [
  {
    id: 'transunet',
    name: 'TransUNet',
    accuracy: 96.0,
    widthClass: 'w-[96%]',
    summary: 'Combines CNN spatial encoders with Transformer self-attention to capture wide canopy boundaries and winding river corridors accurately.',
    role: 'Primary production inference model served via FastAPI.',
  },
  {
    id: 'attention-unet',
    name: 'Attention U-Net',
    accuracy: 93.2,
    widthClass: 'w-[86%]',
    summary: 'Uses attention gates on skip connections to suppress irrelevant terrain background and sharpen small deforestation clearing edges.',
    role: 'Strong baseline with faster CPU-assisted batch inference.',
  },
  {
    id: 'resnet-34',
    name: 'ResNet-34',
    accuracy: 89.4,
    widthClass: 'w-[76%]',
    summary: 'Lightweight encoder backbone benchmarked to measure accuracy gains from global attention mechanisms on satellite tiles.',
    role: 'Initial benchmark architecture for validation comparison.',
  },
];

export interface PipelineStage {
  id: string;
  step: string;
  label: string;
  sublabel: string;
  detail: string;
  accent?: 'amber' | 'mint';
}

export const TWO_WIN_STAGES: PipelineStage[] = [
  {
    id: 'edge',
    step: 'EDGE HARDWARE',
    label: 'ESP32 Wearables',
    sublabel: 'HR · SpO2 · Sleep',
    detail: 'Microcontroller sensor node samples heart rate, blood oxygen saturation, sleep duration, and motion cadence at low power.',
  },
  {
    id: 'transport',
    step: 'TRANSPORT',
    label: 'MQTT Ingestion',
    sublabel: 'pub/sub telemetry',
    detail: 'Lightweight broker streams structured JSON telemetry packets with resilient reconnection handling over intermittent links.',
  },
  {
    id: 'risk',
    step: 'RISK ENGINE',
    label: 'RF + Neural Net',
    sublabel: 'early risk scoring',
    detail: 'Hybrid Random Forest and neural-network inference pipeline evaluates rolling biometric windows for early anomaly alerts.',
    accent: 'amber',
  },
  {
    id: 'twin',
    step: 'DIGITAL TWIN',
    label: 'React Dashboard',
    sublabel: 'live patient state',
    detail: 'Interactive digital-twin interface surfaces live vitals, historical trend deviations, and prioritized preventive insights.',
    accent: 'mint',
  },
];

export const SOPHYRA_STAGES: PipelineStage[] = [
  {
    id: 'input',
    step: '01 · INPUT',
    label: 'Topic + Pace',
    sublabel: 'Learner input',
    detail: 'Captures the learner target topic, current familiarity level, and weekly study pace to scope depth and prerequisites.',
  },
  {
    id: 'graph',
    step: '02 · ENGINE',
    label: 'Course Graph',
    sublabel: 'Dynamic syllabus',
    detail: 'Builds a dependency-ordered syllabus graph that unlocks concepts incrementally instead of handing out a static playlist.',
    accent: 'amber',
  },
  {
    id: 'loop',
    step: '03 · FEEDBACK',
    label: 'Quiz + YouTube API',
    sublabel: 'Recalibrates next module',
    detail: 'Scores comprehension quizzes and pulls targeted video explanations via the YouTube API, looping weak areas back into the course graph.',
  },
];

export interface ExperienceItem {
  period: string;
  shortPeriod: string;
  role: string;
  company: string;
  shortCompany: string;
  description: string;
  shortDescription: string;
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    period: 'JUN – AUG 2026',
    shortPeriod: 'JUN – AUG 2026',
    role: 'AI Intern',
    company: 'TechMahindra Makers Lab',
    shortCompany: 'TECHMAHINDRA',
    description:
      'Built a data pipeline converting Class 1–12 textbooks into structured multilingual Q&A datasets for LLM fine-tuning, enforcing deduplication and language consistency checks.',
    shortDescription:
      'Multilingual LLM Q&A dataset pipeline with automated deduplication and validation.',
  },
  {
    period: 'JAN – MAY 2026',
    shortPeriod: 'JAN – MAY 2026',
    role: 'Full Stack Developer',
    company: 'Digitize Planet',
    shortCompany: 'DIGITIZE PLANET',
    description:
      'Troubleshot client-reported issues on a production React, Node.js, and MongoDB portal—cutting average query execution time by ~30% and media loading overhead by ~40%.',
    shortDescription:
      'Cut DB query time by ~30% and media load overhead by ~40% on a production portal.',
  },
  {
    period: 'JUN – JUL 2025',
    shortPeriod: 'JUN – JUL 2025',
    role: 'Web Developer',
    company: 'Cognifyz',
    shortCompany: 'COGNIFYZ',
    description:
      'Built Python and FastAPI REST APIs for a stock prediction web application and shipped features in Agile sprints.',
    shortDescription: 'Python & FastAPI REST APIs for a stock prediction web app.',
  },
];

export interface StackCategory {
  title: string;
  items: string;
}

export const STACK_CATEGORIES: StackCategory[] = [
  {
    title: 'SYSTEM DESIGN & INTEGRATION',
    items: 'REST APIs, Webhooks, Message Queuing, Retry Handling, Proxy Layer, Socket.io, MQTT',
  },
  {
    title: 'ML & DATA PIPELINES',
    items: 'PyTorch, TransUNet, Attention U-Net, OpenCV, Random Forest, LLM Fine-Tuning Datasets',
  },
  {
    title: 'BACKEND & FRONTEND',
    items: 'Python, JavaScript, SQL, FastAPI, Node.js, React.js, Next.js, Tailwind CSS',
  },
  {
    title: 'DATABASES & CLOUD',
    items: 'PostgreSQL, MySQL, MongoDB, Query Optimization, Google BigQuery, AWS, Docker',
  },
];

export const CREDENTIAL_HIGHLIGHTS: string[] = [
  'Shortlisted — SuperHack by AWS (2025)',
  'Finalist — RECKON 6.0, Jodhpur (1,000+ teams)',
  '200+ LeetCode solved · HackerRank 5-star SQL',
];
