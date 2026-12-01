/** Jeu d'icônes original (trait 1.8px), en SVG inline : aucun fichier externe à charger. */
const PATHS = {
  battery: <><rect x="3" y="7" width="16" height="10" rx="2" /><path d="M21 10.5v3" /><path d="M10 9.5l-2 3h3l-2 3" /></>,
  bolt: <path d="M13 3L5 13.5h6L10 21l8-10.5h-6L13 3z" />,
  car: <><path d="M4 15.5V12l2-5h12l2 5v3.5" /><path d="M3 15.5h18v2.5H3z" /><circle cx="7.5" cy="18" r="1.6" /><circle cx="16.5" cy="18" r="1.6" /><path d="M6.5 11h11" /></>,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.2-4.2" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  checkCircle: <><circle cx="12" cy="12" r="9" /><path d="M8 12.3l2.8 2.8L16.2 9.6" /></>,
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  chevronDown: <path d="M6 9l6 6 6-6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  phone: <path d="M6.6 3.5h2.8l1.4 4-2 1.3a11 11 0 005.4 5.4l1.3-2 4 1.4v2.8a2 2 0 01-2.2 2A16 16 0 014.6 5.7a2 2 0 012-2.2z" />,
  mail: <><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="M3.5 7l8.5 6 8.5-6" /></>,
  pin: <><path d="M12 21s-7-6.1-7-11.5a7 7 0 0114 0C19 14.9 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7.5V12l3 2" /></>,
  shield: <><path d="M12 3l7.5 3v5.5c0 4.7-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.8-7.5-9.5V6L12 3z" /><path d="M8.8 12l2.2 2.2 4.3-4.4" /></>,
  swap: <><path d="M4 8h13l-3.5-3.5" /><path d="M20 16H7l3.5 3.5" /></>,
  pulse: <path d="M3 12h4l2.5-6 5 12 2.5-6h4" />,
  wrench: <path d="M14.5 6.5a4 4 0 015.2 5.2l-8.9 8.9a2.1 2.1 0 01-3-3l8.9-8.9a4 4 0 01-2.2-2.2zM15.5 4.5l4 4" />,
  document: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></>,
  help: <><circle cx="12" cy="12" r="9" /><path d="M9.6 9.3a2.5 2.5 0 014.8 1c0 1.7-2.4 2.2-2.4 3.7" /><path d="M12 17.2v.1" /></>,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5.5M12 7.8v.1" /></>,
  alert: <><path d="M12 4l9 16H3z" /><path d="M12 10v4.5M12 17.4v.1" /></>,
  truck: <><path d="M3 6.5h11v9H3zM14 10h4l3 3v2.5h-7" /><circle cx="7" cy="17.5" r="1.7" /><circle cx="17.5" cy="17.5" r="1.7" /></>,
  recycle: <><path d="M7.5 10L5 14.5h5" /><path d="M5 14.5l2.5 4.5h4M16.5 10l2.5 4.5-2.5 4.5h-2" /><path d="M9 6.5L12 2l3 4.5M12 2v0M14.8 7.2L12.5 11" /></>,
  layers: <><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5" /></>,
  filter: <path d="M4 5h16l-6.2 7.5V19l-3.6-1.8v-4.7L4 5z" />,
  euro: <><path d="M17.5 6.5a6.5 6.5 0 100 11" /><path d="M5 10.5h8M5 13.5h8" /></>,
};

export default function Icon({ name, size = 20, title, className, strokeWidth = 1.8 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
    >
      {title && <title>{title}</title>}
      {PATHS[name]}
    </svg>
  );
}
