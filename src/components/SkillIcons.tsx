import React from 'react';

export interface SkillDefinition {
  id: string;
  name: string;
  shortNote: string;
  icon: React.ReactNode;
}

export const SKILLS: SkillDefinition[] = [
  {
    id: 'office',
    name: 'Microsoft Office',
    shortNote: 'Docs, Sheets & Slides',
    icon: (
      <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="m365a" x1="8" y1="6" x2="26" y2="22" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4F46E5" />
            <stop offset="1" stopColor="#7C3AED" />
          </linearGradient>
          <linearGradient id="m365b" x1="20" y1="7" x2="34" y2="30" gradientUnits="userSpaceOnUse">
            <stop stopColor="#A855F7" />
            <stop offset="1" stopColor="#EC4899" />
          </linearGradient>
          <linearGradient id="m365c" x1="7" y1="22" x2="32" y2="35" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2563EB" />
            <stop offset="1" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
        <path
          d="M20 6C16.2 6 12.8 7.8 10.6 10.8L6.5 16.5C5.2 18.3 5.5 20.8 7.2 22.2L13.5 17L19 13.5C21.5 12 24.4 13.8 24.4 16.7V11.2C24.4 8.3 22.7 6 20 6Z"
          fill="url(#m365a)"
        />
        <path
          d="M20 6C24.1 6 27.6 8.3 29.4 11.7L33.6 19.3C34.9 21.6 34.1 24.6 31.8 25.9L25.5 29.5C27.5 28.1 28.2 25.3 27 23.1L22.8 15.2C21.8 13.3 19.6 12.8 18 13.8L20 6Z"
          fill="url(#m365b)"
        />
        <path
          d="M7.2 22.2C5.4 24.7 6.1 28.2 8.8 29.8L16.3 34.1C18.6 35.4 21.4 35.4 23.7 34.1L31.8 29.4C33.4 28.5 34.2 26.8 34 25C33.5 25.4 32.8 25.8 32.1 26.2L22.5 30.8C20.9 31.6 19.1 31.6 17.5 30.8L12.6 28.2C10.5 27.1 10 24.4 11.5 22.6L13.5 17L7.2 22.2Z"
          fill="url(#m365c)"
        />
      </svg>
    ),
  },
  {
    id: 'autocad',
    name: 'AutoCAD',
    shortNote: '2D DED & Shop Drawings',
    icon: (
      <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="32" height="32" rx="7" fill="#E51050" />
        <path
          d="M21.9 9.5H18.1L10.6 30.5H14.9L16.6 25.5H23.4L25.1 30.5H29.4L21.9 9.5ZM17.8 21.8L20 15.1L22.2 21.8H17.8Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    id: 'sketchup',
    name: 'SketchUp',
    shortNote: '3D Architectural Modeling',
    icon: (
      <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
        <path d="M20.2 5L34 11.4L26.2 15.8L12.9 10.2L20.2 5Z" fill="#005F9E" />
        <path d="M6.5 13.8L24.8 21.4L34 16V26.6L19.4 35L6.5 29.2V13.8Z" fill="#005F9E" />
        <path d="M12.8 17.3L24.8 22.6L19.8 25.8L10.6 21.8V18.8L12.8 17.3Z" fill="#FFFFFF" />
        <path d="M24.8 22.6L30.8 19.3V24.4L24.8 27.9V22.6Z" fill="#FFFFFF" fillOpacity="0.82" />
      </svg>
    ),
  },
  {
    id: 'layout',
    name: 'SketchUp LayOut',
    shortNote: '2D Technical Documentation',
    icon: (
      <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="32" height="32" rx="7" fill="#E72B2D" />
        <path d="M10.5 10.5H15.8V24.5H29.5V29.5H10.5V10.5Z" fill="#FFFFFF" />
        <rect x="19.5" y="10.5" width="10" height="10.5" rx="1.5" fill="#FFFFFF" fillOpacity="0.84" />
      </svg>
    ),
  },
  {
    id: 'enscape',
    name: 'Enscape',
    shortNote: 'Real-time Rendering',
    icon: (
      <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="15.5" fill="#F08300" />
        <path
          d="M11 25.2C14.8 16.4 21.6 12.2 29.8 13C24.8 18 22 23 19.2 29C15.6 28.2 12.8 26.9 11 25.2Z"
          fill="#FFFFFF"
        />
        <circle cx="16.2" cy="15.2" r="2.4" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: 'photoshop',
    name: 'Photoshop',
    shortNote: 'Post-processing & Visuals',
    icon: (
      <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="32" height="32" rx="7" fill="#001E36" stroke="#31A8FF" strokeWidth="1.5" />
        <text
          x="20"
          y="25.5"
          textAnchor="middle"
          fill="#31A8FF"
          fontSize="15.5"
          fontWeight="700"
          fontFamily="Geist, system-ui, sans-serif"
        >
          Ps
        </text>
      </svg>
    ),
  },
  {
    id: 'canva',
    name: 'Canva',
    shortNote: 'Presentation Layouts',
    icon: (
      <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="canvaGrad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00C4CC" />
            <stop offset="0.55" stopColor="#2687E8" />
            <stop offset="1" stopColor="#7D2AE8" />
          </linearGradient>
        </defs>
        <circle cx="20" cy="20" r="15.5" fill="url(#canvaGrad)" />
        <path
          d="M25.4 23.6C24.2 25.7 22.1 27 19.7 27C15.7 27 13 24 13 20C13 15.8 16.1 12.6 20.2 12.6C22.4 12.6 24.3 13.7 25.3 15.5"
          stroke="#FFFFFF"
          strokeWidth="2.9"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'figma',
    name: 'Figma',
    shortNote: 'UI/UX Wireframing',
    icon: (
      <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
        <path d="M15 15C12.24 15 10 12.76 10 10C10 7.24 12.24 5 15 5H20V15H15Z" fill="#F24E1E" />
        <path d="M20 5H25C27.76 5 30 7.24 30 10C30 12.76 27.76 15 25 15H20V5Z" fill="#FF7262" />
        <path d="M20 20C20 17.24 22.24 15 25 15C27.76 15 30 17.24 30 20C30 22.76 27.76 25 25 25C22.24 25 20 22.76 20 20Z" fill="#1ABCFE" />
        <path d="M10 30C10 27.24 12.24 25 15 25H20V30C20 32.76 17.76 35 15 35C12.24 35 10 32.76 10 30Z" fill="#0ACF83" />
        <path d="M10 20C10 17.24 12.24 15 15 15H20V25H15C12.24 25 10 22.76 10 20Z" fill="#A259FF" />
      </svg>
    ),
  },
  {
    id: 'framer',
    name: 'Framer',
    shortNote: 'Interactive Web Design',
    icon: (
      <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
        <path
          d="M11 6H29V15.5H20L11 6ZM11 15.5H20L29 25H11V15.5ZM11 25H20V34L11 25Z"
          className="fill-ink transition-colors duration-500"
        />
      </svg>
    ),
  },
  {
    id: 'fusion',
    name: 'Fusion Autodesk',
    shortNote: 'Parametric 3D Basics',
    icon: (
      <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="32" height="32" rx="7" fill="#FF6B00" />
        <path d="M13 10H27.2V14.5H17.9V18.5H25.4V22.9H17.9V30H13V10Z" fill="#FFFFFF" />
      </svg>
    ),
  },
];

export function GmailLogo({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M6 15.5V36C6 37.6569 7.34315 39 9 39H13.5V22.8L6 17.1V15.5Z" fill="#4285F4" />
      <path d="M42 15.5V36C42 37.6569 40.6569 39 39 39H34.5V22.8L42 17.1V15.5Z" fill="#34A853" />
      <path d="M34.5 13.5V22.8L42 17.1V13.2C42 9.9 38.2 8 35.6 10L34.5 10.8V13.5Z" fill="#FBBC04" />
      <path d="M13.5 22.8V10.8L24 18.8L34.5 10.8V22.8L24 30.8L13.5 22.8Z" fill="#EA4335" />
      <path d="M6 13.2V17.1L13.5 22.8V10.8L12.4 10C9.8 8 6 9.9 6 13.2Z" fill="#C5221F" />
    </svg>
  );
}

export function WhatsAppLogo({ className = 'h-12 w-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="4" y="4" width="40" height="40" rx="11" fill="#25D366" />
      <path
        d="M24 11.5C17.1 11.5 11.5 17 11.5 23.8C11.5 26.2 12.2 28.4 13.4 30.3L12 36L17.9 34.5C19.7 35.5 21.8 36.1 24 36.1C30.9 36.1 36.5 30.6 36.5 23.8C36.5 17 30.9 11.5 24 11.5Z"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M19.8 18.4C19.4 17.6 19 17.6 18.6 17.6C18.3 17.6 17.9 17.6 17.6 17.6C17.2 17.6 16.6 17.7 16.1 18.3C15.6 18.9 14.3 20.1 14.3 22.6C14.3 25.1 16.2 27.5 16.4 27.8C16.7 28.2 20 33.4 25.1 35.4C29.4 37.1 30.3 36.7 31.2 36.6C32.2 36.5 34.2 35.4 34.7 34.1C35.1 32.8 35.1 31.7 35 31.4C34.9 31.2 34.5 31 33.9 30.7C33.3 30.4 30.5 29.1 30 28.9C29.5 28.7 29.1 28.6 28.7 29.2C28.3 29.7 27.2 31 26.9 31.3C26.5 31.7 26.2 31.7 25.6 31.4C25 31.1 23.1 30.5 20.9 28.5C19.2 27 18 25.1 17.7 24.5C17.3 23.9 17.7 23.6 17.9 23.3C18.2 23 18.5 22.6 18.8 22.2C19.1 21.9 19.2 21.6 19.4 21.2C19.6 20.8 19.5 20.5 19.3 20.2C19.2 19.9 18.1 17.1 17.7 16.3"
        fill="#FFFFFF"
        transform="translate(2.2, 0.2) scale(0.84)"
      />
    </svg>
  );
}
