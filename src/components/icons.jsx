const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  viewBox: "0 0 24 24",
  "aria-hidden": true,
};

export function SearchIcon(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export function CartIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M2.5 4h2.2l2.1 10.4a1.6 1.6 0 0 0 1.6 1.3h8.4a1.6 1.6 0 0 0 1.6-1.2L20 7.5H6" />
      <circle cx="9.5" cy="19.5" r="1.5" />
      <circle cx="17.5" cy="19.5" r="1.5" />
    </svg>
  );
}

export function UserIcon(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="8" r="3.6" />
      <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
    </svg>
  );
}

export function MenuIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M3.5 6.5h17M3.5 12h17M3.5 17.5h17" />
    </svg>
  );
}

export function CloseIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

/* --- line icons for the "Meet Ajji" section --- */
const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  viewBox: "0 0 48 48",
  "aria-hidden": true,
};

export function MortarIcon(props) {
  return (
    <svg {...line} {...props}>
      <path d="M28 6.5 18.5 22" />
      <path d="m26.5 5 3.6-1.4a1.8 1.8 0 0 1 1.3 3.3l-3.5 1.6" />
      <path d="M9 22h30" />
      <path d="M12 22c0 8.3 5.4 15 12 15s12-6.7 12-15" />
      <path d="M18 37.5h12" />
      <path d="M20 41h8" />
    </svg>
  );
}

export function SprigIcon(props) {
  return (
    <svg {...line} {...props}>
      <path d="M24 43V16" />
      <path d="M24 24c0-7 4.5-13 12-15 1 8-3 15-12 15Z" />
      <path d="M24 33c-6 0-10-4.5-10.5-11 6 .5 10 4.5 10.5 11Z" />
      <circle cx="14" cy="39" r="2.5" />
    </svg>
  );
}

export function PotIcon(props) {
  return (
    <svg {...line} {...props}>
      <path d="M9 18h30l-2.5 19a4 4 0 0 1-4 3.5H15.5a4 4 0 0 1-4-3.5L9 18Z" />
      <path d="M6.5 18h35" />
      <path d="M20 27c-1.6 1.6-1.6 3.4 0 5" />
      <path d="M24.5 27c-1.6 1.6-1.6 3.4 0 5" />
      <path d="M16 12c0-2.5 2.5-2.5 2.5-5" />
      <path d="M24 10.5c0-2.5 2.5-2.5 2.5-5" />
      <path d="M32 12c0-2.5 2.5-2.5 2.5-5" />
    </svg>
  );
}

export function ChevronIcon(props) {
  return (
    <svg {...line} {...props}>
      <path d="M28 8 14 24l14 16" />
    </svg>
  );
}
