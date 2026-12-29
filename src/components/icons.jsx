import {
  BookOpen,
  ChartColumn,
  CodeXml,
  LayoutTemplate,
  MessageCircle,
  Play,
  Send,
  ShieldCheck,
  Table2,
} from 'lucide-react';

export const CATEGORY_ICONS = {
  shield: ShieldCheck,
  code: CodeXml,
  sheet: Table2,
  layout: LayoutTemplate,
  chart: ChartColumn,
  book: BookOpen,
};

export const categoryIcon = (key) => CATEGORY_ICONS[key] ?? BookOpen;

export const BrandGlyph = ({ d }) => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden>
    <path d={d} />
  </svg>
);

export const SOCIALS = [
  {
    key: 'facebook',
    label: 'Facebook',
    icon: (
      <BrandGlyph d="M14 22v-8h3l.5-3.5H14V8.3c0-1 .4-1.8 1.9-1.8h1.8V3.3C17.300 3.200 16.300 3 15.200 3 12.500 3 10.500 4.700 10.500 7.900v2.600H7.500V14h3v8z" />
    ),
  },
  {
    key: 'x',
    label: 'X (Twitter)',
    icon: (
      <BrandGlyph d="M3 3h5.200l4.500 6.200L18 3h2.500l-6.600 7.700L21.500 21h-5.200l-5-6.800L5.400 21H3l7.100-8.300zM6.600 4.700l10.500 14.600h1.500L8 4.700z" />
    ),
  },
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    icon: <MessageCircle size={17} />,
  },
  {
    key: 'telegram',
    label: 'Telegram',
    icon: <Send size={17} />,
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    icon: (
      <BrandGlyph d="M4 9h3.600v11H4zM5.800 3.500a2 2 0 110 4 2 2 0 010-4zM10 9h3.400v1.600c.6-1 1.800-1.900 3.500-1.900 3 0 4.100 1.900 4.100 5V20h-3.600v-5.700c0-1.500-.5-2.400-1.800-2.400s-2 1-2 2.500V20H10z" />
    ),
  },
  {
    key: 'youtube',
    label: 'YouTube',
    icon: <Play size={17} />,
  },
];

export const Logo = () => (
  <svg viewBox="0 0 40 40" className="size-9" aria-hidden>
    <defs>
      <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#9b6bff" />
        <stop offset="1" stopColor="#3a14a0" />
      </linearGradient>
    </defs>
    <path fill="url(#lg)" d="M20 3 38 11.500 20 20 2 11.500z" />
    <path fill="none" stroke="url(#lg)" strokeWidth="5" strokeLinejoin="round" d="M8 19v10l12 6 12-6V19" />
  </svg>
);
