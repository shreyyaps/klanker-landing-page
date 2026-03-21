"use client";

import { motion } from "framer-motion";

export function DeliveryTrike() {
  return (
    <motion.div
      className="relative mx-auto w-full max-w-md px-4"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="animate-float-trike">
        <svg
          viewBox="0 0 400 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-full drop-shadow-[0_0_40px_rgba(34,211,238,0.25)]"
          aria-hidden
        >
          <defs>
            <linearGradient id="neon-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="50%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <motion.g
            filter="url(#glow)"
            animate={{ opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <ellipse
              cx="200"
              cy="268"
              rx="140"
              ry="12"
              stroke="url(#neon-stroke)"
              strokeWidth="1.5"
              opacity="0.35"
            />

            <path
              d="M200 95 L200 200"
              stroke="url(#neon-stroke)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M200 200 L120 248 M200 200 L280 248"
              stroke="url(#neon-stroke)"
              strokeWidth="3"
              strokeLinecap="round"
            />

            <circle cx="120" cy="258" r="28" stroke="url(#neon-stroke)" strokeWidth="3" />
            <circle cx="280" cy="258" r="28" stroke="url(#neon-stroke)" strokeWidth="3" />
            <circle cx="200" cy="268" r="22" stroke="url(#neon-stroke)" strokeWidth="3" />

            <circle cx="120" cy="258" r="8" fill="#22d3ee" opacity="0.5" />
            <circle cx="280" cy="258" r="8" fill="#22d3ee" opacity="0.5" />
            <circle cx="200" cy="268" r="6" fill="#a855f7" opacity="0.6" />

            <rect
              x="145"
              y="115"
              width="110"
              height="75"
              rx="10"
              stroke="url(#neon-stroke)"
              strokeWidth="2.5"
            />
            <path
              d="M155 125 H245 M155 140 H230"
              stroke="#22d3ee"
              strokeWidth="1.5"
              opacity="0.5"
            />

            <motion.ellipse
              cx="200"
              cy="78"
              rx="22"
              ry="10"
              stroke="#22d3ee"
              strokeWidth="2"
              fill="rgba(34,211,238,0.12)"
              animate={{
                scale: [1, 1.08, 1],
                opacity: [0.6, 1, 0.6],
              }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />
            <circle cx="200" cy="72" r="5" fill="#22d3ee" />

            <path
              d="M168 95 L168 70 Q200 52 232 70 L232 95"
              stroke="url(#neon-stroke)"
              strokeWidth="2"
              fill="none"
            />
          </motion.g>
        </svg>
      </div>
      <p className="mt-2 text-center text-xs tracking-[0.35em] text-slate-500 uppercase">
        ADS · L4 pathing · trike stability
      </p>
    </motion.div>
  );
}
