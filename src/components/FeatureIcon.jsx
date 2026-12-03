// Menyediakan ikon SVG lokal untuk bagian Basic Features.
import React from 'react';

const ikonFitur = {
  guide: (
    <>
      <circle cx="16" cy="16" r="12" />
      <path d="m20.5 11.5-2.8 6.2-6.2 2.8 2.8-6.2 6.2-2.8Z" />
      <path d="M16 2v3M30 16h-3M16 30v-3M2 16h3" />
    </>
  ),
  music: (
    <>
      <path d="M18 25V6l11-2v19" />
      <path d="M18 10 29 8" />
      <ellipse cx="13" cy="26" rx="5" ry="3" />
      <ellipse cx="24" cy="23" rx="5" ry="3" />
    </>
  ),
  yacht: (
    <>
      <path d="M4 22h24l-4 6H9l-5-6Z" />
      <path d="M16 4v18M16 6l9 12H16M14 10 7 18h7" />
      <path d="M3 30c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0 4 1.5 6 0 3-1.5 5 0" />
    </>
  ),
  wifi: (
    <>
      <path d="M3 11a20 20 0 0 1 26 0" />
      <path d="M7 16a14 14 0 0 1 18 0" />
      <path d="M11 21a8 8 0 0 1 10 0" />
      <circle cx="16" cy="26" r="1.5" />
    </>
  ),
  event: (
    <>
      <rect x="4" y="6" width="24" height="23" rx="2" />
      <path d="M10 3v6M22 3v6M4 13h24M10 20l4 4 8-8" />
    </>
  ),
  global: (
    <>
      <circle cx="16" cy="16" r="13" />
      <path d="M3 16h26M16 3a20 20 0 0 1 0 26M16 3a20 20 0 0 0 0 26" />
      <path d="M5.5 8h21M5.5 24h21" />
    </>
  ),
};

export default function FeatureIcon({ name }) {
  return (
    <svg
      className="tripzap-service-icon"
      width="1em"
      height="1em"
      viewBox="0 0 32 32"
      role="img"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ikonFitur[name] || ikonFitur.guide}
    </svg>
  );
}
