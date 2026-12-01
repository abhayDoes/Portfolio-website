import { type FC } from "react";

interface TechLogoProps {
  icon: string;
  className?: string;
}

export const TechLogo: FC<TechLogoProps> = ({ icon, className = "h-5 w-5" }) => {
  switch (icon) {
    case "python":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <path
            d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h3.9v.6H6.6S4 6 4 9.9c0 3.9 2.3 3.8 2.3 3.8h1.4v-1.8s-.1-2.3 2.2-2.3h3.9s2.1 0 2.1-2.1V4.1S16.2 2 11.9 2zm-2 1.2a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9H12v-.6h5.4s2.6.3 2.6-3.6c0-3.9-2.3-3.8-2.3-3.8h-1.4v1.8s.1 2.3-2.2 2.3h-3.9s-2.1 0-2.1 2.1v3.4S7.8 22 12.1 22zm2-1.2a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4z"
            fill="#FFD43B"
          />
        </svg>
      );
    case "numpy":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <path d="M12 2L3 7v10l9 5 9-5V7l-9-5z" fill="#4D77CF" fillOpacity="0.25" stroke="#4DABCF" strokeWidth="1.6" />
          <path d="M8.5 16V8l7 8V8" stroke="#4DABCF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "pandas":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <rect x="6" y="3" width="2.6" height="7" rx="1" fill="#E70488" />
          <rect x="6" y="13" width="2.6" height="8" rx="1" fill="#FFCA00" />
          <rect x="10.7" y="6" width="2.6" height="12" rx="1" fill="#FFFFFF" />
          <rect x="15.4" y="3" width="2.6" height="8" rx="1" fill="#FFCA00" />
          <rect x="15.4" y="14" width="2.6" height="7" rx="1" fill="#E70488" />
        </svg>
      );
    case "scikit":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <circle cx="9.5" cy="14" r="6" fill="#F89939" fillOpacity="0.85" />
          <circle cx="15" cy="9.5" r="5" fill="#3499CD" fillOpacity="0.85" />
        </svg>
      );
    case "scipy":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <circle cx="12" cy="12" r="9" stroke="#0054A6" strokeWidth="2" fill="#0054A6" fillOpacity="0.2" />
          <path d="M7 14c2-4 4-4 5 0s3 4 5 0" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "matplotlib":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <circle cx="12" cy="12" r="9" stroke="#94A3B8" strokeWidth="1.5" />
          <path d="M12 12L12 3A9 9 0 0 1 20.5 9L12 12z" fill="#F47B20" />
          <path d="M12 12L20.5 9A9 9 0 0 1 15 20.5L12 12z" fill="#2BC7B9" />
          <path d="M12 12L15 20.5A9 9 0 0 1 4.5 17L12 12z" fill="#B9456E" />
        </svg>
      );
    case "genai":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <path
            d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z"
            fill="#2BC7B9"
          />
          <circle cx="18.5" cy="5.5" r="1.5" fill="#F47B20" />
        </svg>
      );
    case "prompt":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <rect x="3" y="4" width="18" height="16" rx="3" stroke="#E88BD2" strokeWidth="1.7" />
          <path d="M7 9l3 3-3 3M12 15h5" stroke="#E88BD2" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(120 12 12)" />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#3178C6" />
          <path d="M6.5 11.5h5M9 11.5v6.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M17.5 12.2c-.5-.4-1.1-.7-1.8-.7-1 0-1.7.5-1.7 1.3 0 .9.8 1.2 1.8 1.5 1.1.3 2 .7 2 1.9 0 1.2-1 2-2.4 2-.9 0-1.7-.3-2.3-.8" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#F7DF1E" />
          <path d="M10.5 11.5v5c0 1.2-.7 1.8-1.7 1.8-.7 0-1.2-.3-1.5-.8M17.5 12.2c-.5-.4-1.1-.7-1.8-.7-1 0-1.7.5-1.7 1.3 0 .9.8 1.2 1.8 1.5 1.1.3 2 .7 2 1.9 0 1.2-1 2-2.4 2-.9 0-1.7-.3-2.3-.8" stroke="#111" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "html":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <path d="M4 3l1.5 16.2L12 21l6.5-1.8L20 3H4z" fill="#E34F26" />
          <path d="M12 4.5v15l5.2-1.4L18.4 4.5H12z" fill="#EF652A" />
          <path d="M7.5 8h9l-.3 2.3H10l.2 2.2h5.7l-.5 5-3.4 1-3.4-1-.2-2.2h2.2l.1 1.1 1.3.4 1.3-.4.2-2.1H8.2L7.5 8z" fill="#fff" />
        </svg>
      );
    case "css":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <path d="M4 3l1.5 16.2L12 21l6.5-1.8L20 3H4z" fill="#1572B6" />
          <path d="M12 4.5v15l5.2-1.4L18.4 4.5H12z" fill="#33A9DC" />
          <path d="M7.8 8h8.4l-.3 2.2h-4l3.7 1.6-.4 4.7-3.2 1-3.2-1-.2-2h2.1l.1 1 1.2.4 1.2-.4.2-1.8H8.5l.2-2h4.2l.2-1.5H7.8V8z" fill="#fff" />
        </svg>
      );
    case "expo":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <path d="M12 4L3.5 19h3.2L12 9.2 17.3 19h3.2L12 4z" fill="#FFFFFF" />
        </svg>
      );
    case "eas":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#4630EB" fillOpacity="0.25" stroke="#818CF8" strokeWidth="1.5" />
          <path d="M12 5.5L5.5 17.5h2.6L12 10.2l3.9 7.3h2.6L12 5.5z" fill="#A5B4FC" />
        </svg>
      );
    case "fastapi":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <circle cx="12" cy="12" r="9.5" fill="#009688" />
          <path d="M13 5.5L7.5 13h4.5l-1 5.5L16.5 11H12l1-5.5z" fill="#fff" />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <path d="M12 2.5L4 7v10l8 4.5 8-4.5V7l-8-4.5z" fill="#539E43" fillOpacity="0.25" stroke="#68A063" strokeWidth="1.7" />
          <path d="M9.5 15V9l5 6V9" stroke="#68A063" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "express":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <rect x="2.5" y="4.5" width="19" height="15" rx="3" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1.4" />
          <path d="M6.5 9.5h4M6.5 12h3.5M6.5 14.5h4M13 9.5l4.5 5M17.5 9.5L13 14.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "api":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <path d="M8 7L3 12l5 5M16 7l5 5-5 5M13.5 5l-3 14" stroke="#2BC7B9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <ellipse cx="12" cy="6.5" rx="7" ry="3" fill="#336791" fillOpacity="0.4" stroke="#5B9BD5" strokeWidth="1.6" />
          <path d="M5 6.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5M5 11.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5" stroke="#5B9BD5" strokeWidth="1.6" />
        </svg>
      );
    case "sqlite":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <rect x="4" y="3" width="16" height="18" rx="3" fill="#0F80CC" fillOpacity="0.25" stroke="#38BDF8" strokeWidth="1.6" />
          <path d="M8 9h8M8 13h8M8 17h5" stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "supabase":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <path d="M13.2 21c-.5.7-1.6.3-1.6-.5v-7.5h7.6c1 0 1.6 1.1 1 1.9L13.2 21z" fill="#3ECF8E" />
          <path d="M10.8 3c.5-.7 1.6-.3 1.6.5v7.5H4.8c-1 0-1.6-1.1-1-1.9L10.8 3z" fill="#3ECF8E" fillOpacity="0.65" />
        </svg>
      );
    case "firebase":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <path d="M5 18L7.5 4.5l4 7.5L5 18z" fill="#FFA000" />
          <path d="M5 18l9.5-9.5L19 18l-7 3.5L5 18z" fill="#FFCA28" />
          <path d="M14.5 8.5L16.5 5l2.5 13-4.5-9.5z" fill="#F57C00" />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <path d="M12 2.5C8.5 7 7 10.5 7 13.8c0 3 2.2 5.4 5 6.2 2.8-.8 5-3.2 5-6.2 0-3.3-1.5-6.8-5-11.3z" fill="#47A248" />
          <path d="M12 7v14" stroke="#B8E986" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "ffmpeg":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <path d="M4 6h5l-5 5v2l7-7h4L4 17v1h3l11-11v4l-7 7h4l5-5v4l-3 3h3" stroke="#007808" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <path d="M12 2.5L21.5 12 12 21.5 2.5 12 12 2.5z" fill="#F05032" fillOpacity="0.2" stroke="#F05032" strokeWidth="1.6" />
          <circle cx="9.5" cy="9.5" r="1.5" fill="#F05032" />
          <circle cx="14.5" cy="14.5" r="1.5" fill="#F05032" />
          <circle cx="14.5" cy="9.5" r="1.5" fill="#F05032" />
          <path d="M9.5 11v3.5c0 .8.7 1.5 1.5 1.5h2" stroke="#F05032" strokeWidth="1.5" />
        </svg>
      );
    case "vite":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <path d="M20.5 5.5L12 20.5 3.5 5.5l8.5 1.8 8.5-1.8z" fill="#646CFF" fillOpacity="0.3" stroke="#BD34FE" strokeWidth="1.6" />
          <path d="M13 4l-3.5 7h3l-1.5 5 5-7.5h-3L13 4z" fill="#FFEA83" />
        </svg>
      );
    case "vercel":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <path d="M12 4L21 19.5H3L12 4z" fill="#FFFFFF" />
        </svg>
      );
    case "render":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#46E3B7" fillOpacity="0.2" stroke="#46E3B7" strokeWidth="1.6" />
          <path d="M8.5 16V8h4.2a2.5 2.5 0 0 1 0 5H8.5m4.2 0l2.8 3" stroke="#46E3B7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "aws":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <path
            d="M4.5 15.5c4.5 3 10.5 3 15 0"
            stroke="#FF9900"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M17.5 14l2.3 1.2-.8 2.4"
            stroke="#FF9900"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6.5 12l1.6-5h1.2l1.6 5m-3.6-1.6h2.8M12 7l.9 5 1.1-3.5L15.1 12l.9-5"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <circle cx="12" cy="12" r="8" stroke="#2BC7B9" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="3" fill="#F47B20" />
        </svg>
      );
  }
};
