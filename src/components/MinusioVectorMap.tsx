import React, { useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { TranslationBundle } from '../i18n/translations';
import { PREMIUM_EASE } from './MotionPrimitives';

interface MinusioVectorMapProps {
  t: TranslationBundle['vectorMap'];
}

export const MinusioVectorMap: React.FC<MinusioVectorMapProps> = ({ t }) => {
  const [selectedRouteId, setSelectedRouteId] = useState<'locarno' | 'lugano' | 'bus'>('locarno');
  const prefersReduced = useReducedMotion();

  const activeRoute = t.routes.find((r) => r.id === selectedRouteId) ?? t.routes[0];

  return (
    <div className="rounded-[20px] border border-[#ddc3b0] dark:border-[#5c4331] bg-[#fff8f0] dark:bg-[#3a2a1c] p-6 sm:p-7 shadow-[0_14px_36px_-22px_rgba(50,33,19,0.16)]">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c8956c]">
            {t.eyebrow}
          </p>
          <h3 className="font-display text-[24px] font-normal leading-[1.2] text-[#322113] dark:text-[#f9f1e8]">
            {t.title}
          </h3>
          <p className="mt-1 text-[13px] text-[#745844] dark:text-[#ddc3b0]">{t.subtitle}</p>
        </div>

        <a
          href="https://www.openstreetmap.org/?mlat=46.1782&mlon=8.8143#map=16/46.1782/8.8143"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-[7px] border border-[#ddc3b0] dark:border-[#5c4331] px-3 py-1.5 text-[12px] font-medium text-[#322113] dark:text-[#f9f1e8] hover:border-[#c8956c] hover:text-[#c8956c] transition-colors"
        >
          <span>{t.directionsCta}</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
        </a>
      </div>

      {/* Stylized Earth-Toned Vector Cartography of Minusio & Lake Maggiore */}
      <div className="relative overflow-hidden rounded-[14px] border border-[#ddc3b0]/80 dark:border-[#5c4331] bg-[#f9f1e8] dark:bg-[#2a1d12]">
        <svg
          viewBox="0 0 480 280"
          className="block h-auto w-full"
          role="img"
          aria-label={`${t.studioMarkerLabel} — ${t.title}`}
        >
          {/* Soft topographic contour lines */}
          <path
            d="M-20 55 C85 32, 195 68, 310 42 C395 22, 450 38, 500 28"
            fill="none"
            stroke="var(--accent-soft)"
            strokeWidth="1"
            opacity="0.65"
          />
          <path
            d="M-20 92 C95 75, 200 105, 325 82 C405 68, 455 80, 500 72"
            fill="none"
            stroke="var(--accent-soft)"
            strokeWidth="1"
            opacity="0.5"
          />

          {/* Lake Maggiore warm clay-sage organic water wash */}
          <path
            d="M-10 218 C75 202, 160 226, 255 204 C338 186, 412 198, 495 178 L495 295 L-10 295 Z"
            fill="var(--accent-soft)"
            opacity="0.45"
          />
          <path
            d="M-10 236 C85 222, 175 244, 270 222 C348 206, 420 214, 495 198 L495 295 L-10 295 Z"
            fill="var(--accent-sage)"
            opacity="0.16"
          />

          {/* Secondary Minusio neighborhood streets */}
          <path
            d="M70 112 L135 162 M175 94 L196 154 M242 96 L236 168 M315 84 L328 158 M132 190 L225 182"
            fill="none"
            stroke="var(--accent-soft)"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.85"
          />

          {/* Via Verbano (Main lakeshore road Locarno <-> Minusio <-> Tenero/Lugano) */}
          <path
            d="M18 192 C110 176, 205 168, 295 154 C370 142, 425 124, 468 106"
            fill="none"
            stroke="var(--accent-mid)"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.5"
          />

          {/* Via Remorino branch leading to Studio Remorino */}
          <path
            d="M214 166 C218 148, 224 132, 232 118"
            fill="none"
            stroke="var(--accent-mid)"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity="0.6"
          />

          {/* Highlighted Route Path based on user selection */}
          {selectedRouteId === 'locarno' && (
            <motion.path
              key="route-locarno"
              initial={prefersReduced ? { opacity: 1 } : { pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.55, ease: PREMIUM_EASE }}
              d="M42 188 C115 176, 172 170, 214 166 C218 148, 224 132, 232 118"
              fill="none"
              stroke="#c8956c"
              strokeWidth="3.8"
              strokeLinecap="round"
            />
          )}

          {selectedRouteId === 'lugano' && (
            <motion.path
              key="route-lugano"
              initial={prefersReduced ? { opacity: 1 } : { pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.55, ease: PREMIUM_EASE }}
              d="M454 112 C405 130, 352 145, 295 154 C262 159, 236 163, 214 166 C218 148, 224 132, 232 118"
              fill="none"
              stroke="#c8956c"
              strokeWidth="3.8"
              strokeLinecap="round"
            />
          )}

          {selectedRouteId === 'bus' && (
            <motion.path
              key="route-bus"
              initial={prefersReduced ? { opacity: 1 } : { pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: PREMIUM_EASE }}
              d="M174 170 C190 168, 204 167, 214 166 C218 148, 224 132, 232 118"
              fill="none"
              stroke="var(--accent-sage)"
              strokeWidth="3.6"
              strokeDasharray="5 5"
              strokeLinecap="round"
            />
          )}

          {/* Origin Town Nodes */}
          <circle cx="42" cy="188" r="4.5" fill="var(--bg-surface)" stroke="var(--accent-mid)" strokeWidth="2" />
          <text
            x="42"
            y="174"
            fontSize="10.5"
            fontWeight="600"
            fill="var(--text-body)"
            style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            Locarno
          </text>

          <circle cx="174" cy="170" r="4" fill="var(--bg-surface)" stroke="var(--accent-sage)" strokeWidth="2" />
          <text
            x="146"
            y="157"
            fontSize="9.5"
            fontWeight="500"
            fill="var(--text-muted)"
            style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            FART 311
          </text>

          <circle cx="454" cy="112" r="4.5" fill="var(--bg-surface)" stroke="var(--accent-mid)" strokeWidth="2" />
          <text
            x="448"
            y="98"
            textAnchor="end"
            fontSize="10.5"
            fontWeight="600"
            fill="var(--text-body)"
            style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            Tenero · Lugano (A2)
          </text>

          {/* Lake label */}
          <text
            x="338"
            y="246"
            fontSize="11.5"
            fontStyle="italic"
            fill="var(--text-body)"
            opacity="0.78"
            style={{ fontFamily: 'Cormorant Garamond, Georgia, serif' }}
          >
            {t.lakeLabel}
          </text>

          {/* Studio Remorino Destination Double-Ring Marker */}
          <circle cx="232" cy="118" r="15" fill="#c8956c" opacity="0.16" />
          <circle cx="232" cy="118" r="9.5" fill="var(--bg-surface)" stroke="#c8956c" strokeWidth="2.2" />
          <circle cx="232" cy="118" r="3.6" fill="var(--accent-sage)" />

          {/* Studio Label */}
          <rect
            x="170"
            y="72"
            width="124"
            height="25"
            rx="8"
            fill="var(--bg-surface)"
            stroke="var(--accent-soft)"
            strokeWidth="1"
          />
          <text
            x="232"
            y="88.5"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="600"
            fill="var(--text-deep)"
            style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            {t.studioMarkerLabel}
          </text>
        </svg>
      </div>

      {/* Interactive Arrival Route Tabs */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        {t.routes.map((routeOption) => {
          const isSelected = routeOption.id === selectedRouteId;
          return (
            <button
              key={routeOption.id}
              type="button"
              onClick={() => setSelectedRouteId(routeOption.id)}
              aria-pressed={isSelected}
              className={`rounded-[9px] border px-2.5 py-2 text-left transition-colors cursor-pointer ${
                isSelected
                  ? 'border-[#c8956c] bg-[#fdebd3]/85 dark:bg-[#493524]'
                  : 'border-[#ddc3b0]/80 dark:border-[#5c4331] bg-transparent hover:border-[#b79279]'
              }`}
            >
              <p className="truncate text-[12px] font-semibold text-[#322113] dark:text-[#f9f1e8]">
                {routeOption.label}
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-[#c8956c] tabular-nums">
                {routeOption.duration}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Route Note */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeRoute.id}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -4 }}
          transition={{ duration: 0.22, ease: PREMIUM_EASE }}
          className="mt-4 flex items-start gap-2.5 border-t border-[#ddc3b0]/70 dark:border-[#5c4331] pt-3.5"
        >
          <MapPin
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-sage)]"
            strokeWidth={1.6}
            aria-hidden="true"
          />
          <p className="text-[13px] leading-[1.6] text-[#745844] dark:text-[#ddc3b0]">
            {activeRoute.description}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
