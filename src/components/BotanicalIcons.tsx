import React from 'react';
import { BotanicalEmblemKey } from '../data/practiceData';

export const BotanicalCornerBranch: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 180 180"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M24 156C56 122 86 92 146 34"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
    />
    <path
      d="M64 116C52 96 55 76 72 64C78 83 76 102 64 116Z"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M84 96C106 104 126 98 136 80C115 76 96 82 84 96Z"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M104 75C94 56 97 39 112 29C118 45 115 62 104 75Z"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M124 55C142 60 157 54 164 40C147 38 133 43 124 55Z"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M42 138C30 124 30 108 42 96C49 110 49 125 42 138Z"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const BotanicalArcFlourish: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 120 48" fill="none" aria-hidden="true" className={className}>
    <path
      d="M10 34C38 14 82 14 110 34"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
    />
    <path
      d="M60 19C55 11 56 5 60 3C64 5 65 11 60 19Z"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M42 22C34 17 31 11 33 6C40 8 43 14 42 22Z"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M78 22C86 17 89 11 87 6C80 8 77 14 78 22Z"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ServiceBotanicalEmblem: React.FC<{ emblem: BotanicalEmblemKey; className?: string }> = ({
  emblem,
  className = '',
}) => {
  switch (emblem) {
    case 'manual':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <circle cx="40" cy="40" r="24" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 4" opacity="0.55" />
          <path
            d="M22 45C28 37 36 35 45 36C51 37 56 34 59 30"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M21 53C29 45 38 44 48 45C54 46 58 43 61 39"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M36 24C36 29 39 33 43 34C46 30 45 25 41 22C39 22 37 23 36 24Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'spine':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <path
            d="M40 16C36 26 44 35 40 45C37 53 41 60 40 65"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {[22, 30, 38, 46, 54].map((y, idx) => (
            <path
              key={y}
              d={`M${idx % 2 === 0 ? 31 : 32} ${y}C36 ${y - 2} 44 ${y - 2} ${idx % 2 === 0 ? 49 : 48} ${y}`}
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          ))}
          <path
            d="M25 40C20 34 20 27 25 22"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path
            d="M55 40C60 34 60 27 55 22"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.6"
          />
        </svg>
      );
    case 'senior':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <path d="M18 58H62" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path
            d="M40 58V28"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M40 44C32 41 27 34 28 26C35 27 40 33 40 44Z"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <path
            d="M40 39C48 36 53 29 52 21C45 22 40 28 40 39Z"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <circle cx="40" cy="21" r="2.5" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'postop':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <circle cx="40" cy="40" r="21" stroke="currentColor" strokeWidth="1.35" strokeDasharray="48 12" />
          <path
            d="M40 27V53M27 40H53"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M32 32C35 28 45 28 48 32"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.65"
          />
        </svg>
      );
    case 'craniosacral':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <path
            d="M22 40C28 28 52 28 58 40C52 52 28 52 22 40Z"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <circle cx="40" cy="40" r="9" stroke="currentColor" strokeWidth="1.35" />
          <circle cx="40" cy="40" r="2.5" stroke="currentColor" strokeWidth="1.35" />
          <path
            d="M40 18V23M40 57V62"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            opacity="0.65"
          />
        </svg>
      );
    case 'lymphatic':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <path
            d="M19 32C27 26 35 38 43 32C51 26 57 34 62 30"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M19 42C27 36 35 48 43 42C51 36 57 44 62 40"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M19 52C27 46 35 58 43 52C51 46 57 54 62 50"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'fascial':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <path
            d="M24 52C28 32 52 32 56 52"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M28 26C36 44 44 44 52 26"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="40" cy="40" r="22" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
        </svg>
      );
    case 'breath':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <path
            d="M40 20V58"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M40 31C30 28 22 33 22 43C22 50 28 54 36 52"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M40 31C50 28 58 33 58 43C58 50 52 54 44 52"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M31 41C34 39 37 39 40 41C43 39 46 39 49 41"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      );
  }
};
