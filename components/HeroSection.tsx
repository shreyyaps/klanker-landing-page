"use client";

import { motion } from "framer-motion";
import { DeliveryTrike } from "./DeliveryTrike";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.15 * i,
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function HeroSection() {
  return (
    <div className="relative isolate flex min-h-screen flex-col">
      <div
        className="pointer-events-none fixed inset-0 -z-20"
        style={{
          background:
            "radial-gradient(ellipse 120% 80% at 50% -20%, rgba(34, 211, 238, 0.14), transparent 55%), radial-gradient(ellipse 90% 60% at 100% 50%, rgba(168, 85, 247, 0.12), transparent 50%), radial-gradient(ellipse 70% 50% at 0% 80%, rgba(34, 211, 238, 0.08), transparent 45%), #030712",
        }}
      />

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div
          className="animate-aurora absolute -left-1/4 top-1/4 h-[520px] w-[520px] rounded-full blur-[100px]"
          style={{
            background:
              "radial-gradient(circle, rgba(34, 211, 238, 0.35) 0%, transparent 65%)",
          }}
        />
        <div
          className="animate-aurora absolute -right-1/4 bottom-0 h-[480px] w-[480px] rounded-full blur-[90px]"
          style={{
            background:
              "radial-gradient(circle, rgba(168, 85, 247, 0.3) 0%, transparent 65%)",
            animationDelay: "-4s",
          }}
        />
      </div>

      <div
        className="pointer-events-none fixed inset-0 -z-10 opacity-[0.07]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(34, 211, 238, 0.35) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34, 211, 238, 0.35) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />
      <div
        className="animate-grid-drift pointer-events-none fixed inset-0 -z-10 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(168, 85, 247, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(168, 85, 247, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />

      <div className="pointer-events-none fixed inset-x-0 top-0 -z-5 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
      <div className="animate-scan pointer-events-none fixed inset-x-0 top-0 -z-5 h-32 bg-gradient-to-b from-cyan-400/10 to-transparent" />

      <header className="flex items-center justify-between px-6 py-6 md:px-12">
        <motion.div
          className="font-display text-lg font-semibold tracking-[0.2em] text-cyan-300/90"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          ROBATOCS
        </motion.div>
        <motion.span
          className="rounded-full border border-cyan-500/25 bg-cyan-500/5 px-3 py-1 text-[10px] font-medium tracking-widest text-cyan-200/80 uppercase backdrop-blur-sm"
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Robotics
        </motion.span>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-6 pb-20 pt-4 md:px-12">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
          <motion.p
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mb-4 text-sm font-medium tracking-[0.4em] text-slate-400 uppercase"
          >
            Last-mile autonomy
          </motion.p>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="font-display text-4xl leading-tight font-bold tracking-tight text-slate-100 sm:text-5xl md:text-6xl"
          >
            Self-driving{" "}
            <span className="animate-shimmer-text">delivery trikes</span>
            <br />
            <span className="text-slate-400">for the city ahead</span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 md:text-lg"
          >
            Robatocs builds stable, sensor-rich autonomous robots that move
            goods through dense streets—quiet, efficient, and built for real
            weather.
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="animate-pulse-ring mt-10 inline-flex items-center gap-3 rounded-2xl border border-cyan-500/30 bg-slate-950/60 px-8 py-4 backdrop-blur-md"
          >
            <span className="font-display text-sm font-semibold tracking-[0.35em] text-cyan-200 uppercase">
              Coming soon
            </span>
            <span className="flex gap-1 text-cyan-400" aria-hidden>
              <span className="coming-dot inline-block h-1.5 w-1.5 rounded-full bg-current" />
              <span className="coming-dot inline-block h-1.5 w-1.5 rounded-full bg-current" />
              <span className="coming-dot inline-block h-1.5 w-1.5 rounded-full bg-current" />
            </span>
          </motion.div>

          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-14 w-full"
          >
            <DeliveryTrike />
          </motion.div>

          <motion.form
            custom={5}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-12 flex w-full max-w-md flex-col gap-3 sm:flex-row sm:items-stretch"
            onSubmit={(e) => e.preventDefault()}
          >
            <label htmlFor="notify-email" className="sr-only">
              Email for launch updates
            </label>
            <input
              id="notify-email"
              type="email"
              placeholder="you@company.com"
              className="min-h-12 flex-1 rounded-xl border border-slate-700/80 bg-slate-950/70 px-4 text-slate-200 placeholder:text-slate-600 outline-none ring-cyan-500/40 transition-[box-shadow,border-color] focus:border-cyan-500/50 focus:ring-2"
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="font-display min-h-12 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 px-8 text-sm font-semibold tracking-wide text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.35)]"
            >
              Notify me
            </motion.button>
          </motion.form>
          <p className="mt-2 text-xs text-slate-600">
            No spam—launch window and pilot cities only.
          </p>
        </div>
      </main>

      <footer className="border-t border-slate-800/80 px-6 py-6 text-center text-xs text-slate-600 md:px-12">
        © {new Date().getFullYear()} Robatocs. Autonomous systems under
        development.
      </footer>
    </div>
  );
}
