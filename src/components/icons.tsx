type P = { className?: string; size?: number };
const base = (size = 20) => ({ width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true });

export const Search = ({ className, size }: P) => (<svg {...base(size)} className={className}><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>);
export const Heart = ({ className, size }: P) => (<svg {...base(size)} className={className}><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" /></svg>);
export const Bag = ({ className, size }: P) => (<svg {...base(size)} className={className}><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>);
export const Chat = ({ className, size }: P) => (<svg {...base(size)} className={className}><path d="M4 5h16v11H9l-5 4V5Z" /></svg>);
export const Gem = ({ className, size }: P) => (<svg {...base(size)} className={className}><path d="M6 4h12l3 5-9 11L3 9l3-5Z" /><path d="M3 9h18M9 4l3 16M15 4l-3 16" /></svg>);
export const Close = ({ className, size }: P) => (<svg {...base(size)} className={className}><path d="M6 6l12 12M18 6 6 18" /></svg>);
export const Menu = ({ className, size }: P) => (<svg {...base(size)} className={className}><path d="M4 7h16M4 12h16M4 17h16" /></svg>);
export const Arrow = ({ className, size }: P) => (<svg {...base(size)} className={className}><path d="M4 12h15m-5-5 5 5-5 5" /></svg>);
export const Chev = ({ className, size, dir = "r" }: P & { dir?: "l" | "r" }) => (<svg {...base(size)} className={className}><path d={dir === "r" ? "m9 6 6 6-6 6" : "m15 6-6 6 6 6"} /></svg>);
export const Plus = ({ className, size }: P) => (<svg {...base(size ?? 14)} className={className} strokeWidth={2}><path d="M12 5v14M5 12h14" /></svg>);
export const Insta = ({ className, size }: P) => (<svg {...base(size)} className={className}><rect x="4" y="4" width="16" height="16" rx="4.5" /><circle cx="12" cy="12" r="3.6" /><circle cx="17" cy="7" r=".6" fill="currentColor" /></svg>);
export const Hammer = ({ className, size }: P) => (<svg {...base(size)} className={className}><path d="m14 7 3-3 3 3-3 3M14 7l-9.5 9.5a1.4 1.4 0 0 0 2 2L16 9" /></svg>);
