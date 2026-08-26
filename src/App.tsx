import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, LayoutGrid, Maximize2, X } from "lucide-react";
import { DECK } from "./slides";
import { EASE } from "./slides/ui";

const W = 1600;
const H = 900;
const N = DECK.length;

const variants = {
  enter: (d: number) => ({ x: d > 0 ? 110 : -110, opacity: 0, filter: "blur(10px)" }),
  show: { x: 0, opacity: 1, filter: "blur(0px)" },
  exit: (d: number) => ({ x: d > 0 ? -80 : 80, opacity: 0, filter: "blur(10px)" }),
};

export default function App() {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);
  const [scale, setScale] = useState(1);
  const [overview, setOverview] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const onResize = () => setScale(Math.min(window.innerWidth / W, window.innerHeight / H));
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const go = useCallback(
    (delta: number) => {
      setDir(delta > 0 ? 1 : -1);
      setIdx((i) => Math.min(N - 1, Math.max(0, i + delta)));
    },
    []
  );

  const jump = useCallback((i: number) => {
    setIdx((cur) => {
      setDir(i > cur ? 1 : -1);
      return i;
    });
    setOverview(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen();
    else rootRef.current?.requestFullscreen?.();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown" || e.key === "ArrowDown") {
        if (overview) return;
        e.preventDefault();
        go(1);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp" || e.key === "ArrowUp") {
        if (overview) return;
        e.preventDefault();
        go(-1);
      } else if (e.key === "Home") jump(0);
      else if (e.key === "End") jump(N - 1);
      else if (e.key.toLowerCase() === "o") setOverview((v) => !v);
      else if (e.key === "Escape") setOverview(false);
      else if (e.key.toLowerCase() === "f") toggleFullscreen();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, jump, overview, toggleFullscreen]);

  const Current = DECK[idx].C;

  return (
    <div
      ref={rootRef}
      className="font-body fixed inset-0 overflow-hidden bg-navy-990"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (dx < -64) go(1);
        else if (dx > 64) go(-1);
        touchX.current = null;
      }}
    >
      {/* ambient surround */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(1100px_640px_at_50%_-20%,rgba(49,144,245,0.10),transparent_60%),radial-gradient(900px_560px_at_50%_120%,rgba(44,199,149,0.07),transparent_60%)]" />

      {/* 16:9 stage */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="relative shrink-0 overflow-hidden shadow-[0_60px_160px_-40px_rgba(0,0,0,0.8)] ring-1 ring-white/10"
          style={{ width: W, height: H, transform: `scale(${scale})` }}
        >
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <motion.div
              key={idx}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="show"
              exit="exit"
              transition={{ duration: 0.5, ease: EASE }}
              className="absolute inset-0"
            >
              <Current />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* edge click zones */}
      <button
        aria-label="Anterior"
        onClick={() => go(-1)}
        className="group absolute left-0 top-0 flex h-full w-[72px] items-center justify-start pl-3 text-white/0 transition-colors hover:text-white/50"
      >
        <ChevronLeft className="h-6 w-6 transition-transform duration-300 group-hover:-translate-x-1" />
      </button>
      <button
        aria-label="Próximo"
        onClick={() => go(1)}
        className="group absolute right-0 top-0 flex h-full w-[72px] items-center justify-end pr-3 text-white/0 transition-colors hover:text-white/50"
      >
        <ChevronRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-1" />
      </button>

      {/* progress */}
      <div className="absolute inset-x-0 bottom-0 z-30 flex flex-col items-center">
        <div className="mb-3 flex items-center gap-[5px]">
          {DECK.map((s, i) => (
            <button
              key={s.id}
              onClick={() => jump(i)}
              aria-label={s.section}
              className="group relative py-1"
            >
              <span
                className={`block h-[3px] rounded-full transition-all duration-500 ${
                  i === idx
                    ? "w-9 bg-gradient-to-r from-tech-400 to-health-400"
                    : i < idx
                      ? "w-4 bg-white/35 group-hover:bg-white/60"
                      : "w-4 bg-white/15 group-hover:bg-white/35"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* controls */}
      <div className="absolute bottom-4 right-5 z-30 flex items-center gap-1.5">
        {[
          { icon: ChevronLeft, fn: () => go(-1), label: "Anterior" },
          { icon: ChevronRight, fn: () => go(1), label: "Próximo" },
          { icon: LayoutGrid, fn: () => setOverview((v) => !v), label: "Visão geral" },
          { icon: Maximize2, fn: toggleFullscreen, label: "Tela cheia" },
        ].map((b) => (
          <button
            key={b.label}
            onClick={b.fn}
            aria-label={b.label}
            title={b.label}
            className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-navy-900/70 text-white/50 backdrop-blur-md transition-all hover:border-tech-400/40 hover:text-white"
          >
            <b.icon className="h-4 w-4" strokeWidth={2} />
          </button>
        ))}
      </div>

      {/* hints */}
      <div className="absolute bottom-[22px] left-5 z-30 font-mono text-[10px] uppercase tracking-[0.24em] text-white/25">
        ← → navegar&nbsp;&nbsp;·&nbsp;&nbsp;O visão geral&nbsp;&nbsp;·&nbsp;&nbsp;F tela cheia
      </div>

      {/* overview */}
      <AnimatePresence>
        {overview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0 z-40 overflow-y-auto bg-navy-990/95 backdrop-blur-xl"
            onClick={() => setOverview(false)}
          >
            <div className="mx-auto max-w-[1500px] px-10 py-10" onClick={(e) => e.stopPropagation()}>
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.34em] text-tech-300">Visão geral</div>
                  <div className="mt-1 font-display text-[28px] font-bold text-white">Escola 360° — {N} slides</div>
                </div>
                <button
                  onClick={() => setOverview(false)}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/60 hover:text-white"
                  aria-label="Fechar"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid grid-cols-3 gap-5 xl:grid-cols-6">
                {DECK.map((s, i) => {
                  const Thumb = s.C;
                  return (
                    <motion.button
                      key={s.id}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03, duration: 0.4, ease: EASE }}
                      onClick={() => jump(i)}
                      className={`group overflow-hidden rounded-xl border text-left transition-all hover:-translate-y-1 ${
                        i === idx ? "border-health-400/70 shadow-[0_0_30px_rgba(44,199,149,0.25)]" : "border-white/10 hover:border-white/30"
                      }`}
                    >
                      <div className="relative h-[128px] w-full overflow-hidden bg-navy-950">
                        <div className="pointer-events-none absolute left-0 top-0 origin-top-left" style={{ transform: "scale(0.1425)", width: W, height: H }}>
                          <Thumb />
                        </div>
                      </div>
                      <div className="flex items-center justify-between border-t border-white/10 bg-navy-900/80 px-3 py-2">
                        <span className="truncate font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/60">{s.section}</span>
                        <span className="ml-2 font-mono text-[9.5px] text-white/30">{String(i + 1).padStart(2, "0")}</span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
