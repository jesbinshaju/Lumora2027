import React, { useId } from 'react';
import { motion } from 'framer-motion';

/**
 * Custom vector SVG wordmark matching the LUMORA brand sheet:
 * tight, predictable bounding box (no negative-margin collisions).
 */
export default function LumoraLogo({
  variant = 'gold',
  edition = '2.0',
  className = '',
  animated = true,
}) {
  const uid = useId().replace(/:/g, '');
  const metalId = `metal-${uid}`;
  const haloId = `halo-${uid}`;
  const showSup = edition === '2.0' || edition === '27';
  const is27 = edition === '27';

  return (
    <svg
      viewBox="0 -14 584 88"
      className={`block w-full h-auto overflow-visible select-none ${className}`}
      role="img"
      aria-label={showSup ? `LUMORA ${edition}` : 'LUMORA'}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {variant === 'gold' ? (
          <linearGradient id={metalId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F3E6D3" />
            <stop offset="30%" stopColor="#D6AD62" />
            <stop offset="58%" stopColor="#E8D9F2" />
            <stop offset="80%" stopColor="#B1979A" />
            <stop offset="100%" stopColor="#D6AD62" />
          </linearGradient>
        ) : (
          <linearGradient id={metalId} x1="0%" y1="0%" x2="100%" y2="90%">
            <stop offset="0%" stopColor="#E8D9F2" />
            <stop offset="40%" stopColor="#C7A9F1" />
            <stop offset="75%" stopColor="#C5C3D0" />
            <stop offset="100%" stopColor="#E8D9F2" />
          </linearGradient>
        )}

        <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
          <stop offset="28%" stopColor={variant === 'gold' ? '#E8D9F2' : '#C7A9F1'} stopOpacity="0.4" />
          <stop offset="68%" stopColor="#3B2C62" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#01020E" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g fill={`url(#${metalId})`}>
        {/* L */}
        <path d="M 0 6 H 11.5 V 40.5 H 58 V 52 H 13 C 4.5 52 0 47.2 0 38.8 Z" />
        {/* U */}
        <path d="M 73 6 H 84.5 V 38.2 C 84.5 40.4 86.2 41.6 88.8 41.6 H 126.2 C 128.8 41.6 130.5 40.4 130.5 38.2 V 6 H 142 V 38.5 C 142 47 136.2 52 127 52 H 88 C 78.8 52 73 47 73 38.5 Z" />
        {/* M */}
        <path d="M 157 52 V 10 C 157 7 159.2 6 162.5 6 H 169.5 L 200 37.5 L 230.5 6 H 237.5 C 240.8 6 243 7 243 10 V 52 H 231.5 V 21 L 204 49 C 201.8 51.3 198.2 51.3 196 49 L 168.5 21 V 52 Z" />
        {/* O */}
        <path
          fillRule="evenodd"
          d="M 288 4.5 C 304.8 4.5 316.5 14.5 316.5 29 C 316.5 43.5 304.8 53.5 288 53.5 C 271.2 53.5 259.5 43.5 259.5 29 C 259.5 14.5 271.2 4.5 288 4.5 Z M 288 14 C 277.2 14 270 20.2 270 29 C 270 37.8 277.2 44 288 44 C 298.8 44 306 37.8 306 29 C 306 20.2 298.8 14 288 14 Z"
        />
        {/* R */}
        <path
          fillRule="evenodd"
          d="M 332 52 V 13.5 C 332 8.2 336 6 342 6 H 381 C 394.5 6 402 12.2 402 22 C 402 31.2 394.8 36.8 383.2 36.8 H 376.5 L 403 52 H 383.5 L 358.8 36.8 H 343.5 V 52 Z M 343.5 15.8 V 27 H 380.2 C 386.6 27 390.6 25 390.6 21.4 C 390.6 17.8 386.6 15.8 380.2 15.8 Z"
        />
        {/* A (crossbar-free) */}
        <path d="M 414 52 L 442.5 10 C 445 6.8 447.8 6 451 6 C 454.2 6 457 6.8 459.5 10 L 488 52 H 474.5 L 451 17 L 427.5 52 Z" />

        {showSup && !is27 && (
          <g transform="translate(495, 5)">
            <path d="M 0 0 H 21 C 26 0 28.5 2.4 28.5 6.4 C 28.5 10.2 26 12.4 21 12.4 H 7.2 C 5.8 12.4 5 13 5 14.3 V 15.5 H 28.5 V 20.5 H 0 V 13.6 C 0 9.6 2.5 7.4 7.4 7.4 H 20.4 C 22 7.4 22.8 6.8 22.8 5.9 C 22.8 5 22 4.5 20.4 4.5 H 0 Z" />
            <circle cx="36.5" cy="18.2" r="2.6" />
            <path
              fillRule="evenodd"
              d="M 59 0 C 68.5 0 74.5 4.2 74.5 10.2 C 74.5 16.2 68.5 20.5 59 20.5 C 49.5 20.5 43.5 16.2 43.5 10.2 C 43.5 4.2 49.5 0 59 0 Z M 59 4.8 C 53 4.8 49.5 7.1 49.5 10.2 C 49.5 13.3 53 15.7 59 15.7 C 65 15.7 68.5 13.3 68.5 10.2 C 68.5 7.1 65 4.8 59 4.8 Z"
            />
          </g>
        )}
      </g>

      <circle cx="288" cy="29" r="30" fill={`url(#${haloId})`} />

      <motion.g
        style={{ transformOrigin: '288px 29px' }}
        animate={
          animated
            ? { opacity: [0.88, 1, 0.88], scaleY: [0.96, 1.04, 0.96] }
            : undefined
        }
        transition={
          animated
            ? { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
            : undefined
        }
      >
        <path
          d="M 288 -10 C 289 15, 291.2 25.5, 313 29 C 291.2 32.5, 289 43, 288 68 C 287 43, 284.8 32.5, 263 29 C 284.8 25.5, 287 15, 288 -10 Z"
          fill="#FFFFFF"
        />
        <circle cx="288" cy="29" r="2.6" fill="#FFFFFF" />
      </motion.g>
    </svg>
  );
}
