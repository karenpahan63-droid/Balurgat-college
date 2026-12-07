import React from 'react';

interface CollegeCrestProps {
  className?: string;
}

export const CollegeCrest: React.FC<CollegeCrestProps> = ({ className = 'w-14 h-14' }) => {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Balurghat College Official Emblem"
    >
      {/* Outer Shield & Seal */}
      <circle cx="40" cy="40" r="37" fill="#102F70" stroke="#078DBD" strokeWidth="2.5" />
      <circle cx="40" cy="40" r="32" fill="#FFFFFF" stroke="#164A91" strokeWidth="1.5" />

      {/* Laurel Wreath Arcs */}
      <path
        d="M21 53C15.5 46.5 14 37 17.5 28.5C19 24.8 21.5 21.8 24.5 19.6"
        stroke="#078DBD"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M59 53C64.5 46.5 66 37 62.5 28.5C61 24.8 58.5 21.8 55.5 19.6"
        stroke="#078DBD"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Inner Shield */}
      <path
        d="M26 24H54V41C54 50.5 40 57 40 57C40 57 26 50.5 26 41V24Z"
        fill="#EAF4FC"
        stroke="#102F70"
        strokeWidth="2"
      />

      {/* Lamp of Knowledge */}
      <path d="M40 28C41.8 30.2 42 32.2 40 34C38 32.2 38.2 30.2 40 28Z" fill="#078DBD" />
      <path d="M33 36.5H47L44.5 40.5H35.5L33 36.5Z" fill="#164A91" />

      {/* Open Book */}
      <path
        d="M30 43.5C34 42 37.5 42.5 40 44.5C42.5 42.5 46 42 50 43.5V50.5C46 49 42.5 49.5 40 51.5C37.5 49.5 34 49 30 50.5V43.5Z"
        fill="#FFFFFF"
        stroke="#102F70"
        strokeWidth="1.5"
      />
      <line x1="40" y1="44.5" x2="40" y2="51.5" stroke="#102F70" strokeWidth="1.2" />

      {/* Year Banner */}
      <rect x="27" y="59" width="26" height="9.5" rx="2" fill="#102F70" />
      <text
        x="40"
        y="65.7"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="6.2"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
        letterSpacing="0.8"
      >
        EST. 1948
      </text>
    </svg>
  );
};
