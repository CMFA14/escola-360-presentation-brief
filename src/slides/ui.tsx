import { motion } from "framer-motion";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* ------------------------------------------------------------------ */
/* Reveal — entrance animation used across all slides                  */
/* ------------------------------------------------------------------ */
export function R({
  d = 0,
  y = 26,
  children,
  className,
}: {
  d?: number;
  y?: number;
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ delay: 0.15 + d, duration: 0.75, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Brand lockups                                                       */
/* ------------------------------------------------------------------ */
export function Wordmark({ dark = true, size = "sm" }: { dark?: boolean; size?: "sm" | "lg" }) {
  const big = size === "lg";
  return (
    <div className="flex items-center gap-3">
      <span
        className={cx(
          "font-display font-extrabold uppercase tracking-[0.18em]",
          big ? "text-2xl" : "text-[15px]",
          dark ? "text-white" : "text-navy-800"
        )}
      >
        Certtifica
      </span>
      <span className={cx("rounded-full bg-gradient-to-r from-health-400 to-tech-400", big ? "h-2.5 w-2.5" : "h-1.5 w-1.5")} />
      <span
        className={cx(
          "font-display font-semibold uppercase tracking-[0.28em]",
          big ? "text-2xl" : "text-[13px]",
          dark ? "text-tech-300" : "text-tech-600"
        )}
      >
        Escola 360°
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Fonts / labels                                                      */
/* ------------------------------------------------------------------ */
export function Eyebrow({
  dark = true,
  children,
  className,
}: {
  dark?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "font-mono text-[12.5px] font-medium uppercase tracking-[0.42em]",
        dark ? "text-tech-300/90" : "text-tech-600",
        className
      )}
    >
      {children}
    </div>
  );
}

export function Chip({
  dark = true,
  icon: Icon,
  children,
  className,
}: {
  dark?: boolean;
  icon?: LucideIcon;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 font-body text-[14px] font-medium",
        dark ? "border-white/15 bg-white/[0.06] text-white/85" : "border-navy-700/15 bg-white text-ink-700 shadow-[0_2px_10px_rgba(14,38,68,0.06)]",
        className
      )}
    >
      {Icon && <Icon className="h-3.5 w-3.5" strokeWidth={2.2} />}
      {children}
    </span>
  );
}

export function IconBubble({
  icon: Icon,
  className,
  iconClass,
}: {
  icon: LucideIcon;
  className?: string;
  iconClass?: string;
}) {
  return (
    <div className={cx("grid h-12 w-12 shrink-0 place-items-center rounded-2xl border", className)}>
      <Icon className={cx("h-[22px] w-[22px]", iconClass)} strokeWidth={1.9} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Flow — capsule steps connected by arrows                            */
/* ------------------------------------------------------------------ */
export function Flow({
  steps,
  dark = true,
  accent = false,
  className,
}: {
  steps: { icon?: LucideIcon; label: string; sub?: string }[];
  dark?: boolean;
  accent?: boolean;
  className?: string;
}) {
  return (
    <div className={cx("flex items-center", className)}>
      {steps.map((s, i) => (
        <div key={s.label} className="flex items-center">
          <R d={i * 0.08} y={14}>
            <div
              className={cx(
                "flex items-center gap-2.5 rounded-xl border px-4 py-3",
                accent && i === steps.length - 1
                  ? "border-health-400/50 bg-health-500/15 text-health-300"
                  : dark
                    ? "border-white/15 bg-white/[0.05] text-white/90"
                    : "border-navy-700/15 bg-white text-ink-900 shadow-[0_2px_12px_rgba(14,38,68,0.06)]"
              )}
            >
              {s.icon && (
                <s.icon
                  className={cx(
                    "h-4 w-4",
                    accent && i === steps.length - 1 ? "text-health-300" : dark ? "text-tech-300" : "text-tech-600"
                  )}
                  strokeWidth={2}
                />
              )}
              <div>
                <div className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em]">{s.label}</div>
                {s.sub && <div className={cx("text-[11px]", dark ? "text-white/45" : "text-ink-500")}>{s.sub}</div>}
              </div>
            </div>
          </R>
          {i < steps.length - 1 && (
            <R d={i * 0.08 + 0.05} y={0}>
              <svg width="26" height="14" viewBox="0 0 26 14" className={cx("mx-1.5 shrink-0", dark ? "text-tech-400/70" : "text-tech-600/60")}>
                <path d="M0 7 H20 M15 1 L21 7 L15 13" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" />
              </svg>
            </R>
          )}
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Seal — ringed badge for the accreditation tiers                     */
/* ------------------------------------------------------------------ */
export function SealBadge({
  icon: Icon,
  tint,
  size = 96,
}: {
  icon: LucideIcon;
  tint: "slate" | "tech" | "gold";
  size?: number;
}) {
  const map = {
    slate: { ring: "border-slate-400/40", ring2: "border-slate-400/20", bg: "from-slate-300/20 to-slate-500/10", icon: "text-slate-300" },
    tech: { ring: "border-tech-400/50", ring2: "border-tech-400/20", bg: "from-tech-500/25 to-tech-800/10", icon: "text-tech-300" },
    gold: { ring: "border-gold-400/60", ring2: "border-gold-400/25", bg: "from-gold-400/25 to-gold-600/10", icon: "text-gold-300" },
  }[tint];
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <div className={cx("anim-spin-slower absolute inset-0 rounded-full border border-dashed", map.ring)} />
      <div className={cx("absolute inset-[9%] rounded-full border", map.ring2)} />
      <div className={cx("absolute inset-[19%] rounded-full bg-gradient-to-br", map.bg)} />
      <Icon className={cx("relative", map.icon)} style={{ width: size * 0.3, height: size * 0.3 }} strokeWidth={1.7} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Mock-dashboard atoms                                                */
/* ------------------------------------------------------------------ */
export function Bar({ pct, tint = "bg-tech-400" }: { pct: number; tint?: string }) {
  return (
    <div className="h-[5px] w-full overflow-hidden rounded-full bg-white/10">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ delay: 0.8, duration: 1.1, ease: EASE }}
        className={cx("h-full rounded-full", tint)}
      />
    </div>
  );
}

export function Sparkline({ up = true, stroke = "#52e0b1" }: { up?: boolean; stroke?: string }) {
  const pts = up ? "0,26 12,22 24,24 36,16 48,18 60,10 72,12 84,4" : "0,8 12,12 24,10 36,16 48,14 60,20 72,18 84,24";
  return (
    <svg width="84" height="30" viewBox="0 0 84 30" fill="none" className="overflow-visible">
      <polyline points={pts} stroke={stroke} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="84" cy={up ? 4 : 24} r="3" fill={stroke} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Slide — 1600×900 canvas with brand chrome and ambient background    */
/* ------------------------------------------------------------------ */
const TOTAL = 18;

export function Slide({
  idx,
  section,
  tone = "dark",
  art,
  children,
  className,
  pad = "px-[84px] pb-[64px] pt-[104px]",
}: {
  idx: number;
  section: string;
  tone?: "dark" | "light";
  art?: ReactNode;
  children: ReactNode;
  className?: string;
  pad?: string;
}) {
  const dark = tone === "dark";
  return (
    <section
      className={cx(
        "font-body grain relative h-[900px] w-[1600px] select-none overflow-hidden",
        dark ? "bg-navy-950 text-white" : "bg-paper text-ink-900"
      )}
    >
      {/* ambient background */}
      <div className="pointer-events-none absolute inset-0">
        {dark ? (
          <>
            <div className="absolute inset-0 bg-[radial-gradient(1100px_660px_at_82%_-10%,rgba(49,144,245,0.16),transparent_62%),radial-gradient(900px_600px_at_-8%_108%,rgba(44,199,149,0.13),transparent_60%),linear-gradient(180deg,#050e1c_0%,#071427_100%)]" />
            <div className="gridlines absolute inset-0 opacity-70 [mask-image:radial-gradient(1200px_720px_at_50%_40%,black,transparent_85%)]" />
            <div className="anim-drift-a absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-tech-500/[0.12] blur-[130px]" />
            <div className="anim-drift-b absolute -bottom-48 -left-40 h-[520px] w-[520px] rounded-full bg-health-500/[0.10] blur-[130px]" />
          </>
        ) : (
          <>
            <div className="absolute inset-0 bg-[radial-gradient(1000px_620px_at_85%_-8%,rgba(49,144,245,0.10),transparent_60%),radial-gradient(880px_560px_at_-6%_110%,rgba(44,199,149,0.12),transparent_58%),linear-gradient(180deg,#f3f6fa_0%,#eaeff6_100%)]" />
            <div className="gridlines-paper absolute inset-0 opacity-80 [mask-image:radial-gradient(1200px_720px_at_50%_40%,black,transparent_88%)]" />
          </>
        )}
        {art}
      </div>

      {/* chrome — top */}
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-[84px] pt-9">
        <Wordmark dark={dark} />
        <div className={cx("flex items-center gap-4 font-mono text-[12px] uppercase tracking-[0.3em]", dark ? "text-white/50" : "text-ink-500")}>
          <span>{section}</span>
          <span className={cx("h-1 w-1 rounded-full", dark ? "bg-health-400" : "bg-health-600")} />
          <span>
            {String(idx + 1).padStart(2, "0")}
            <span className={dark ? "text-white/30" : "text-ink-500/50"}> / {TOTAL}</span>
          </span>
        </div>
      </header>

      {/* chrome — bottom mantra */}
      <footer className="absolute bottom-7 left-[84px] z-20">
        <div className={cx("flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.34em]", dark ? "text-white/30" : "text-ink-500/70")}>
          <span>Prevenir</span><i className={cx("h-px w-5", dark ? "bg-white/20" : "bg-navy-700/20")} />
          <span>Medir</span><i className={cx("h-px w-5", dark ? "bg-white/20" : "bg-navy-700/20")} />
          <span>Agir</span><i className={cx("h-px w-5", dark ? "bg-white/20" : "bg-navy-700/20")} />
          <span>Comprovar</span><i className={cx("h-px w-5", dark ? "bg-white/20" : "bg-navy-700/20")} />
          <span>Evoluir</span>
        </div>
      </footer>

      {/* content */}
      <div className={cx("relative z-10 h-full", pad, className)}>{children}</div>
    </section>
  );
}
