/* Line icons matching the reference (stroke = currentColor). */
type P = { className?: string };
const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
} as const;

export const IconKnowledge = ({ className }: P) => (
  <svg className={className} {...base}>
    <path d="M12 6.5C10 5 6.5 4.5 4 5v13c2.5-.5 6 0 8 1.5 2-1.5 5.5-2 8-1.5V5c-2.5-.5-6 0-8 1.5Z" />
    <path d="M12 6.5v13" />
  </svg>
);

export const IconFaith = ({ className }: P) => (
  <svg className={className} {...base}>
    <path d="M12 3v6M12 21a6 6 0 0 0 0-12 6 6 0 0 0 0 12Z" />
    <path d="M12 3c2 2 3 4 3 6M12 3c-2 2-3 4-3 6" />
  </svg>
);

export const IconService = ({ className }: P) => (
  <svg className={className} {...base}>
    <path d="M12 21s-7-4.5-9-9a4.5 4.5 0 0 1 9-2 4.5 4.5 0 0 1 9 2c-2 4.5-9 9-9 9Z" />
  </svg>
);

export const IconDawah = ({ className }: P) => (
  <svg className={className} {...base} strokeWidth={1.4}>
    <path d="M3 11l18-7-7 18-3-8-8-3Z" />
  </svg>
);

export const IconRuqyah = ({ className }: P) => (
  <svg className={className} {...base} strokeWidth={1.4}>
    <path d="M12 21s-7-4.5-9-9a4.5 4.5 0 0 1 9-2 4.5 4.5 0 0 1 9 2c-2 4.5-9 9-9 9Z" />
    <path d="M8 11h2l1-2 2 4 1-2h2" />
  </svg>
);

export const IconTalim = ({ className }: P) => (
  <svg className={className} {...base} strokeWidth={1.4}>
    <path d="M12 3v18M5 8l7-5 7 5" />
    <path d="M5 8v8l7 4 7-4V8" />
  </svg>
);

export const IconBook = ({ className }: P) => (
  <svg className={className} {...base} strokeWidth={1.4}>
    <path d="M4 5c2-1 5-1 8 0v14c-3-1-6-1-8 0V5Z" />
    <path d="M20 5c-2-1-5-1-8 0v14c3-1 6-1 8 0V5Z" />
  </svg>
);

export const IconHeal = ({ className }: P) => (
  <svg className={className} {...base}>
    <path d="M12 21s-7-4.5-9-9a4.5 4.5 0 0 1 9-2 4.5 4.5 0 0 1 9 2c-2 4.5-9 9-9 9Z" />
  </svg>
);

export const IconMoon = ({ className }: P) => (
  <svg className={className} {...base}>
    <path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5Z" />
  </svg>
);

export const IconMosque = ({ className }: P) => (
  <svg className={className} {...base}>
    <path d="M12 3c2.5 2 4 3.5 4 5.5 0 1.4-1.8 2.5-4 2.5s-4-1.1-4-2.5C8 6.5 9.5 5 12 3Z" />
    <path d="M4 21v-7a3 3 0 0 1 3-3M20 21v-7a3 3 0 0 0-3-3M4 21h16M9 21v-3a3 3 0 0 1 6 0v3" />
  </svg>
);

export const IconGrad = ({ className }: P) => (
  <svg className={className} {...base}>
    <path d="M12 3v18M5 8l7-5 7 5" />
    <path d="M5 8v8l7 4 7-4V8" />
  </svg>
);

export const IconDoc = ({ className }: P) => (
  <svg className={className} {...base}>
    <path d="M6 2h8l4 4v16H6z" />
    <path d="M14 2v4h4M9 13h6M9 17h6" />
  </svg>
);

export const IconChild = ({ className }: P) => (
  <svg className={className} {...base}>
    <circle cx="12" cy="6" r="2.5" />
    <path d="M7 21v-5a5 5 0 0 1 10 0v5" />
  </svg>
);

export const IconHands = ({ className }: P) => (
  <svg className={className} {...base}>
    <path d="M12 4c1 2 1 4 1 6M8 10V7M16 10V7" />
    <path d="M5 11a7 7 0 0 0 14 0c0 5-3 9-7 9s-7-4-7-9Z" />
  </svg>
);

export const IconStar = ({ className }: P) => (
  <svg className={className} {...base}>
    <path d="M12 3l2.5 6H21l-5 4 2 7-6-4-6 4 2-7-5-4h6.5Z" />
  </svg>
);
