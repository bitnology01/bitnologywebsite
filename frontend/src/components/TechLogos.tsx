import { type ReactNode } from 'react';

export interface TechItem {
  name: string;
  icon: ReactNode;
}

export const TECH_ITEMS: TechItem[] = [
  {
    name: 'React',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
        <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#61DAFB" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
        <rect width="24" height="24" rx="4" fill="#3178C6" />
        <path
          d="M5.5 11.2h6.2v1.6H9.6v6.7H7.7v-6.7H5.5v-1.6zm7.6 5.8c.5.5 1.3.9 2.2.9.9 0 1.4-.4 1.4-.9 0-.6-.5-.9-1.6-1.3-1.4-.5-2.3-1.2-2.3-2.5 0-1.4 1.2-2.4 3-2.4 1 0 1.9.3 2.5.7l-.6 1.5c-.5-.3-1.1-.6-1.9-.6-.8 0-1.3.3-1.3.8 0 .6.5.8 1.6 1.2 1.5.5 2.3 1.2 2.3 2.5 0 1.5-1.1 2.6-3.2 2.6-1.1 0-2.1-.3-2.7-.8l.6-1.7z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'Python',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
        <path
          d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h3.9v.6H6.5S4 6 4 9.7s2.2 3.6 2.2 3.6h1.3v-1.8s-.1-2.2 2.1-2.2h3.8s2.1 0 2.1-2V4.1S15.9 2 11.9 2zm-2 1.2c.4 0 .7.3.7.7s-.3.7-.7.7-.7-.3-.7-.7.3-.7.7-.7z"
          fill="#3776AB"
        />
        <path
          d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9H12v-.6h5.5S20 18 20 14.3s-2.2-3.6-2.2-3.6h-1.3v1.8s.1 2.2-2.1 2.2h-3.8s-2.1 0-2.1 2v3.2S8.1 22 12.1 22zm2-1.2c-.4 0-.7-.3-.7-.7s.3-.7.7-.7.7.3.7.7-.3.7-.7.7z"
          fill="#FFD43B"
        />
      </svg>
    ),
  },
  {
    name: 'FastAPI',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
        <circle cx="12" cy="12" r="10" fill="#009688" />
        <path d="M12.8 5.5L7.5 13h4.2l-.7 5.5 5.5-7.5h-4.2l.5-5.5z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'Node.js',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
        <path
          d="M12 2L3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2zm0 2.3l6.5 3.7v7.5L12 19.3l-6.5-3.8V8L12 4.3z"
          fill="#539E43"
        />
        <path d="M12 7.2l-4.2 2.4v4.8L12 16.8l4.2-2.4V9.6L12 7.2z" fill="#539E43" />
      </svg>
    ),
  },
  {
    name: 'PostgreSQL',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
        <path
          d="M12 3C7.5 3 4.5 5.8 4.5 9.8c0 2.7 1.3 4.8 3.1 6l-.4 3.7c0 .6.6 1 1.1.7l2.5-1.5c.4.1.8.1 1.2.1 4.5 0 7.5-2.8 7.5-6.8S16.5 3 12 3z"
          fill="#336791"
        />
        <circle cx="9.6" cy="9.5" r="1" fill="#FFFFFF" />
        <circle cx="14.4" cy="9.5" r="1" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'Docker',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
        <path
          d="M13 5h2.2v2.2H13V5zm-3 0h2.2v2.2H10V5zm-3 3h2.2v2.2H7V8zm3 0h2.2v2.2H10V8zm3 0h2.2v2.2H13V8zm3.8 2.6c-.4-.3-1.2-.4-1.8-.2-.1-.7-.6-1.3-1.2-1.7l-.2-.1-.1.2c-.3.6-.3 1.5-.1 2.1H2.8c-.2 1.8.3 3.7 1.4 5.1 1.3 1.6 3.3 2.5 5.9 2.5 5.4 0 9.4-2.5 11.2-7.1.7 0 2.1 0 2.8-1.4l.1-.2-.2-.1c-.5-.3-1.6-.4-2.2-.1z"
          fill="#2496ED"
        />
      </svg>
    ),
  },
  {
    name: 'AWS',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
        <path
          d="M5 14.5c4.2 2.8 9.8 2.8 14 0"
          stroke="#FF9900"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M17.5 13.5l2.2.8-.6 2.2"
          stroke="#FF9900"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <text x="4" y="12" fontSize="7.5" fontWeight="700" fill="currentColor" fontFamily="sans-serif">
          AWS
        </text>
      </svg>
    ),
  },
  {
    name: 'Tailwind CSS',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
        <path
          d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C15.6 7.1 14.5 6 12 6zm-5 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C10.6 13.1 9.5 12 7 12z"
          fill="#38BDF8"
        />
      </svg>
    ),
  },
  {
    name: 'Framer Motion',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
        <path d="M5 3h14v7h-7L5 3zm0 7h7l7 7H5v-7zm0 7h7v5l-7-5z" fill="#BB4B96" />
      </svg>
    ),
  },
  {
    name: 'Vite',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
        <path d="M21 4L12.3 20.5c-.2.4-.7.4-.9 0L3 4c-.2-.4.1-.9.6-.8L12 5l8.4-1.8c.5-.1.8.4.6.8z" fill="#646CFF" />
        <path d="M15.8 3.3L10.5 13l2.4-.5-.8 4.8 4.4-7.5-2.3.5 1.6-7z" fill="#FFD62E" />
      </svg>
    ),
  },
];
