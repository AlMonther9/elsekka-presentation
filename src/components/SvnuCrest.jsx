import React from 'react';

export default function SvnuCrest({ size = 44, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label="South Valley National University Crest"
      className={className}
    >
      <title>South Valley National University (SVNU)</title>
      <defs>
        <linearGradient id="svnuGoldRing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d6ae47" />
          <stop offset="50%" stopColor="#b8860b" />
          <stop offset="100%" stopColor="#886717" />
        </linearGradient>
      </defs>
      {/* Outer seal ring */}
      <circle cx="50" cy="50" r="48" fill="#ffffff" stroke="#1a1a1a" strokeWidth="2.5" />
      <circle cx="50" cy="50" r="43" fill="none" stroke="#e5e7eb" strokeWidth="1" />
      {/* Metallic Gold inner ring */}
      <circle cx="50" cy="50" r="35" fill="none" stroke="url(#svnuGoldRing)" strokeWidth="6" />
      <circle cx="50" cy="50" r="38" fill="none" stroke="#1a1a1a" strokeWidth="0.9" />
      <circle cx="50" cy="50" r="32" fill="#ffffff" stroke="#1a1a1a" strokeWidth="0.9" />

      {/* Top micro-dots representing university text arc */}
      <text
        x="50"
        y="12.5"
        textAnchor="middle"
        fontSize="6.4"
        fontWeight="700"
        fill="#1a1a1a"
        letterSpacing="1.1"
      >
        SVNU • QENA
      </text>
      <text
        x="50"
        y="93.5"
        textAnchor="middle"
        fontSize="6.2"
        fontWeight="700"
        fill="#886717"
      >
        الأهلية
      </text>

      {/* Stylized Upper Egypt Lotus / Papyrus emblem */}
      <g fill="#1a1a1a">
        {/* Stem & base */}
        <path d="M47.5 74 L52.5 74 L51.5 58 L48.5 58 Z" />
        {/* Outer curved leaves */}
        <path d="M49 62 C34 61 27 52 29 40 C34 45 39 51 48 56 Z" />
        <path d="M51 62 C66 61 73 52 71 40 C66 45 61 51 52 56 Z" />
        {/* Lotus petals */}
        <path d="M50 26 C45 36 44 46 50 56 C56 46 55 36 50 26 Z" />
        <path d="M48 55 C39 48 36 39 38 30 C43 35 46 43 48 55 Z" fill="#886717" />
        <path d="M52 55 C61 48 64 39 62 30 C57 35 54 43 52 55 Z" fill="#886717" />
      </g>
      {/* Subtle gold crown dot */}
      <circle cx="50" cy="22.5" r="2.2" fill="#b8860b" />
    </svg>
  );
}

