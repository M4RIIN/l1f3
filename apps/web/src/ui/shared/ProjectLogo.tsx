import { ReactNode } from 'react';
import { WireStack } from './WireStack';

const BASELINE = 'M-118 128H118M-118 124V132M118 124V132';

function WireFrame({ children }: { children: ReactNode }) {
  return (
    <svg className="wire-stack" viewBox="-120 -90 240 220" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeLinejoin="miter">
        {children}
        <path d={BASELINE} opacity="0.7" />
      </g>
    </svg>
  );
}

function KubeLogo() {
  return (
    <WireFrame>
      <polygon points="0,-30 62,2 0,34 -62,2" />
      <path d="M-62 2V74L0 106L62 74V2M0 34V106" />
      <path d="M-62 -22L-34 -8M62 -22L34 -8" strokeDasharray="3 4" opacity="0.7" />
      <rect x="-104" y="-52" width="26" height="26" />
      <rect x="78" y="-52" width="26" height="26" />
      <rect x="-14" y="-84" width="28" height="22" strokeDasharray="3 3" />
      <path d="M0 -62V-30" strokeDasharray="3 4" opacity="0.7" />
      <path d="M-78 -39H-64M78 -39H64" />
    </WireFrame>
  );
}

function EpiccLogo() {
  return (
    <WireFrame>
      <circle cx="0" cy="22" r="84" opacity="0.5" strokeDasharray="2 6" />
      <path d="M38 -22H-34V66H38M-34 22H26" strokeWidth="6" strokeLinejoin="miter" />
      <path d="M-34 -22V66" strokeWidth="6" />
      <path d="M0 -86V-70M0 114V128M-100 22H-86M86 22H100" opacity="0.7" />
    </WireFrame>
  );
}

function DoubleMLogo() {
  return (
    <WireFrame>
      <polyline points="-90,90 -90,-30 -45,40 0,-30 0,90" />
      <polyline points="-10,106 -10,-14 35,56 80,-14 80,106" strokeDasharray="5 4" opacity="0.8" />
      <circle cx="-45" cy="-52" r="9" />
      <circle cx="35" cy="-36" r="9" />
      <path d="M-36 -48Q-5 -78 26 -42" strokeDasharray="3 4" opacity="0.7" />
    </WireFrame>
  );
}

function OrconLogo() {
  return (
    <WireFrame>
      <path d="M-100 22Q0 -64 100 22Q0 108 -100 22Z" />
      <circle cx="0" cy="22" r="34" />
      <circle cx="0" cy="22" r="12" fill="currentColor" />
      <path d="M0 -84V-50M0 94V128M-110 22H-80M80 22H110" opacity="0.7" />
      <path d="M40 -8L66 -34M60 -34H66V-28" />
    </WireFrame>
  );
}

function BadgeLogo() {
  return (
    <WireFrame>
      <polygon points="0,-70 61,-35 61,35 0,70 -61,35 -61,-35" transform="translate(0 20)" />
      <polygon points="0,-44 38,-22 38,22 0,44 -38,22 -38,-22" transform="translate(0 20)" opacity="0.6" />
      <path d="M-18 22L-4 36L22 8" strokeWidth="4" />
      <path d="M-30 90L-44 126L-20 116L-6 128V90M30 90L44 126L20 116L6 128V90" />
    </WireFrame>
  );
}

function CheckEatLogo() {
  return (
    <WireFrame>
      <circle cx="0" cy="26" r="78" />
      <circle cx="0" cy="26" r="52" opacity="0.6" />
      <path d="M-22 26L-6 44L26 6" strokeWidth="5" />
      <path d="M-112 -30V60M-120 -30V-6Q-116 4 -112 4Q-108 4 -104 -6V-30M112 -30V60M112 -30Q124 -10 112 12" opacity="0.7" />
    </WireFrame>
  );
}

function CalendarLogo() {
  return (
    <WireFrame>
      <rect x="-86" y="-40" width="172" height="150" />
      <path d="M-86 -6H86M-52 -62V-30M52 -62V-30" />
      <path d="M-56 24H-36M-12 24H8M32 24H52M-56 58H-36M-12 58H8M-56 92H-36" opacity="0.8" />
      <circle cx="42" cy="78" r="22" />
      <path d="M42 66V78L52 84" />
    </WireFrame>
  );
}

const LOGOS_BY_PROJECT: Record<string, () => ReactNode> = {
  kube: KubeLogo,
  epicc: EpiccLogo,
  doublem: DoubleMLogo,
  'project-orcon': OrconLogo,
  'really-wurth': BadgeLogo,
  'check-eat': CheckEatLogo,
  'upsa-calendar': CalendarLogo,
};

export function ProjectLogo({ slug }: { slug: string }) {
  const Logo = LOGOS_BY_PROJECT[slug];
  return Logo ? <Logo /> : <WireStack />;
}
