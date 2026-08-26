import { motion } from "framer-motion";
import {
  User, Users, Building2, Lock, Siren, Syringe, ShieldPlus, HeartPulse,
  Bell, Activity, TrendingUp, ShieldCheck, MessageCircle, Flag, Check,
} from "lucide-react";
import { Slide, R, EASE, Eyebrow, cx } from "./ui";

/* ================================================================== */
/* 07 — SAÚDE MENTAL                                                  */
/* ================================================================== */
export function S07Mental() {
  const dims = [
    {
      n: "01", icon: User, title: "Individual", tint: "text-health-300", ring: "border-health-400/30 bg-health-500/10",
      desc: "Escuta psicanalítica individual, particular e confidencial.",
      chips: ["Pessoais", "Familiares", "Emocionais", "Relacionais", "Profissionais"],
      extra: (
        <div className="mt-3 flex w-fit items-center gap-2.5 rounded-xl border border-gold-400/40 bg-gold-400/[0.08] px-4 py-2.5">
          <Lock className="h-3.5 w-3.5 shrink-0 text-gold-300" />
          <span className="text-[13.5px] leading-snug text-gold-300/95">
            A escola oferece <strong>acesso ao cuidado</strong>. O conteúdo individual <strong>pertence à pessoa</strong>.
          </span>
        </div>
      ),
    },
    {
      n: "02", icon: Users, title: "Coletivo", tint: "text-tech-300", ring: "border-tech-400/30 bg-tech-500/10",
      desc: "Trabalho em grupo sobre as questões da própria instituição.",
      chips: ["Relações", "Conflitos", "Comunicação", "Limites", "Mudanças", "Convivência", "Desafios com famílias", "Sobrecarga"],
      extra: null,
    },
    {
      n: "03", icon: Building2, title: "Organizacional", tint: "text-gold-300", ring: "border-gold-400/30 bg-gold-400/10",
      desc: "Fatores psicossociais e condições de trabalho — aquilo que a própria escola pode modificar.",
      chips: [],
      extra: (
        <div className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
          {["Escutar", "Compreender", "Identificar padrões", "Intervir", "Acompanhar"].map((s, i, arr) => (
            <span key={s} className="flex items-center gap-1.5">
              <span className="rounded-md border border-white/10 bg-white/[0.05] px-2 py-1">{s}</span>
              {i < arr.length - 1 && <span className="text-health-400/70">→</span>}
            </span>
          ))}
        </div>
      ),
    },
  ];
  return (
    <Slide
      idx={6}
      section="Saúde mental"
      tone="dark"
      art={
        <div className="absolute inset-y-0 right-0 w-[34%]">
          <img src="/img/care.jpg" alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-navy-950/40 mix-blend-multiply" />
          <div className="absolute inset-0 bg-[linear-gradient(95deg,#050e1c_4%,rgba(5,14,28,0.55)_42%,rgba(5,14,28,0.10)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(5,14,28,0.85)_0%,transparent_34%)]" />
          <div className="absolute inset-0 bg-gold-400/[0.06] mix-blend-overlay" />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 0.8, ease: EASE }}
            className="absolute bottom-[104px] left-[64px] right-[40px]"
          >
            <p className="border-l-2 border-gold-400/80 pl-4 font-serif text-[19px] italic leading-snug text-white/90">
              &ldquo;Não queremos apenas ensinar o colaborador a suportar uma rotina difícil.
              Queremos ajudar a construir uma rotina mais saudável.&rdquo;
            </p>
          </motion.div>
        </div>
      }
      pad="pl-[84px] pr-[490px] pt-[118px]"
    >
      <R d={0}><Eyebrow className="mb-3">Cuidar da pessoa inteira</Eyebrow></R>
      <R d={0.08}>
        <h2 className="font-display text-[46px] font-bold leading-[1.05] tracking-[-0.015em]">
          Quem cuida também <span className="bg-gradient-to-r from-gold-300 to-health-300 bg-clip-text text-transparent">precisa ser cuidado.</span>
        </h2>
      </R>
      <R d={0.16}>
        <p className="mt-3 font-serif text-[19px] italic text-white/55">
          O colaborador não deixa de ser pessoa quando entra na escola.
        </p>
      </R>

      <div className="mt-6 space-y-3">
        {dims.map((dim, i) => (
          <R key={dim.n} d={0.24 + i * 0.1}>
            <div className="flex gap-6 rounded-[22px] border border-white/10 bg-white/[0.04] px-6 py-4 backdrop-blur-sm">
              <div className="flex w-[360px] shrink-0 items-start gap-4">
                <div className={cx("grid h-10 w-10 shrink-0 place-items-center rounded-xl border", dim.ring)}>
                  <dim.icon className={cx("h-[18px] w-[18px]", dim.tint)} strokeWidth={2} />
                </div>
                <div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-[11px] text-white/30">{dim.n}</span>
                    <h3 className="font-display text-[20px] font-bold uppercase tracking-[0.05em]">{dim.title}</h3>
                  </div>
                  <p className="mt-1 text-[14px] leading-snug text-white/55">{dim.desc}</p>
                </div>
              </div>
              <div className="flex-1">
                {dim.chips.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {dim.chips.map((c) => (
                      <span key={c} className={cx("rounded-lg border px-2.5 py-[5px] text-[12.5px]", "border-white/10 bg-white/[0.05] text-white/70")}>{c}</span>
                    ))}
                  </div>
                )}
                {dim.extra}
              </div>
            </div>
          </R>
        ))}
      </div>

      <R d={0.6}>
        <div className="mt-6 flex items-center gap-6 font-display text-[24px] font-bold tracking-tight">
          <span className="text-health-300">Cuidamos da pessoa.</span>
          <span className="h-5 w-px bg-white/15" />
          <span className="text-tech-300">Escutamos o coletivo.</span>
          <span className="h-5 w-px bg-white/15" />
          <span className="text-gold-300">Transformamos a organização.</span>
        </div>
      </R>
    </Slide>
  );
}

/* ================================================================== */
/* 08 — PRIMEIROS SOCORROS                                            */
/* ================================================================== */
export function S08FirstAid() {
  const oldSteps = [
    { t: "Treinamento", o: "opacity-80" },
    { t: "Certificado", o: "opacity-60" },
    { t: "Meses sem revisão", o: "opacity-45" },
    { t: "Novos colaboradores aguardando uma nova oportunidade", o: "opacity-30" },
  ];
  const loop = [
    "Treinamento inicial", "Revisões periódicas", "Microtreinamentos", "Simulações",
    "Novos colaboradores integrados", "Cobertura por períodos", "Pessoas acompanhadas",
  ];
  const watch = [
    "Quem foi capacitado", "Quando", "Atualizações", "Novos funcionários",
    "Simulações", "Registros", "Distribuição por período",
  ];
  return (
    <Slide idx={7} section="Primeiros socorros" tone="light" pad="px-[84px] pt-[122px]">
      <div className="flex items-end justify-between">
        <div>
          <R d={0}><Eyebrow dark={false} className="mb-3">Prontidão contínua</Eyebrow></R>
          <R d={0.08}>
            <h2 className="font-display text-[46px] font-bold leading-[1.05] tracking-[-0.015em] text-ink-900">
              Uma emergência não espera <span className="bg-gradient-to-r from-tech-600 to-health-600 bg-clip-text text-transparent">a próxima capacitação.</span>
            </h2>
          </R>
        </div>
        <R d={0.18}>
          <div className="flex items-center gap-3 rounded-2xl border border-gold-500/40 bg-gold-400/10 px-5 py-3.5">
            <Flag className="h-5 w-5 text-gold-600" strokeWidth={2} />
            <span className="font-display text-[19px] font-bold text-ink-900">Lei Lucas como cultura de prontidão.</span>
          </div>
        </R>
      </div>

      <div className="mt-7 flex gap-6">
        {/* model punctual */}
        <R d={0.22} className="w-[360px] shrink-0">
          <div className="flex h-[470px] flex-col rounded-[26px] border border-navy-700/10 bg-white/60 p-6 backdrop-blur-sm">
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-ink-500">Modelo pontual</div>
            <div className="mt-5 flex-1 space-y-0">
              {oldSteps.map((s, i) => (
                <div key={s.t} className={cx(s.o)}>
                  <div className="flex items-center gap-3 rounded-xl border border-navy-700/10 bg-white px-4 py-3">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ink-500/50" />
                    <span className="text-[15px] font-medium leading-snug text-ink-700">{s.t}</span>
                  </div>
                  {i < oldSteps.length - 1 && (
                    <div className="flex justify-center py-1">
                      <svg width="12" height="16" viewBox="0 0 12 16" className="text-ink-500/40">
                        <path d="M6 0 V11 M1 7 L6 12 L11 7" stroke="currentColor" strokeWidth="1.6" fill="none" strokeDasharray="2 3" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <p className="mt-4 text-[11.5px] leading-snug text-ink-500/80">
              Prática pontual ou anual encontrada em algumas instituições.
            </p>
          </div>
        </R>

        {/* escola 360 */}
        <div className="flex-1">
          <R d={0.3}>
            <div className="relative h-[470px] overflow-hidden rounded-[26px] bg-gradient-to-br from-navy-800 via-navy-850 to-navy-900 p-7 shadow-[0_30px_80px_-30px_rgba(6,20,39,0.55)]">
              <div className="dotgrid absolute inset-0 opacity-50 [mask-image:radial-gradient(600px_400px_at_70%_20%,black,transparent)]" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-health-300">Escola 360°</div>
                  <div className="flex items-center gap-2 rounded-full border border-health-400/30 bg-health-500/10 px-3 py-1.5">
                    <span className="anim-pulse-soft h-1.5 w-1.5 rounded-full bg-health-400" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-health-300">Contínuo</span>
                  </div>
                </div>

                {/* loop of steps */}
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {loop.map((l, i) => (
                    <motion.div
                      key={l}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + i * 0.08, duration: 0.5, ease: EASE }}
                      className="flex items-center gap-2"
                    >
                      <div className="flex items-center gap-2.5 rounded-xl border border-tech-400/25 bg-tech-500/10 px-3.5 py-2.5">
                        <span className="font-mono text-[10px] text-tech-300/80">{String(i + 1).padStart(2, "0")}</span>
                        <span className="text-[13.5px] font-medium text-white/90">{l}</span>
                      </div>
                      {i < loop.length - 1 && i !== 3 && <span className="text-health-400/70">→</span>}
                      {i === 3 && <span className="w-full" />}
                    </motion.div>
                  ))}
                </div>
                <motion.svg
                  viewBox="0 0 700 26" preserveAspectRatio="none" className="mt-1 h-[26px] w-full text-health-400/60"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}
                >
                  <path d="M 640 2 C 640 22, 60 22, 40 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeDasharray="3 5" />
                  <path d="M 46 8 L 38 15 L 48 17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <text x="330" y="20" fill="currentColor" fontSize="10" fontFamily="IBM Plex Mono, monospace" letterSpacing="3">REVISITA CONTÍNUA</text>
                </motion.svg>

                {/* system watch */}
                <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-white/50">O sistema acompanha</div>
                  <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2">
                    {watch.map((w, i) => (
                      <motion.div
                        key={w}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.9 + i * 0.05, duration: 0.4 }}
                        className="flex items-center gap-2.5"
                      >
                        <span className="grid h-[18px] w-[18px] place-items-center rounded-full bg-health-500/20">
                          <Check className="h-2.5 w-2.5 text-health-300" strokeWidth={3} />
                        </span>
                        <span className="text-[13.5px] text-white/75">{w}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </R>
        </div>
      </div>

      <R d={0.55}>
        <p className="mt-6 text-center font-display text-[26px] font-semibold leading-snug text-ink-900">
          Mais importante do que possuir um certificado é ter <span className="text-health-600">alguém preparado</span> quando realmente precisar.
        </p>
      </R>
    </Slide>
  );
}

/* ================================================================== */
/* 09 — SAÚDE DO ALUNO                                                */
/* ================================================================== */
export function S09Students() {
  const pillars = [
    { icon: Siren, tint: "text-tech-600", ring: "border-tech-500/30 bg-tech-500/10", t: "Primeiros Socorros", d: "Preparação para intercorrências e emergências." },
    { icon: Syringe, tint: "text-health-600", ring: "border-health-500/30 bg-health-500/10", t: "Doenças e Viroses", d: "Tendências observadas por idade, época do ano e sazonalidade." },
    { icon: ShieldPlus, tint: "text-gold-600", ring: "border-gold-500/30 bg-gold-400/10", t: "Prevenção em Saúde", d: "Ações para os riscos mais frequentes de cada fase da infância." },
    { icon: HeartPulse, tint: "text-navy-700", ring: "border-navy-500/30 bg-navy-500/10", t: "Promoção da Saúde", d: "Hábitos, autocuidado, conhecimento e cultura de saúde." },
  ];
  const pipe = [
    { icon: Activity, t: "Sinais", sub: "idade + sazonalidade + ocorrências" },
    { icon: TrendingUp, t: "Tendência", sub: "identificada" },
    { icon: Bell, t: "Alerta", sub: "preventivo" },
    { icon: ShieldCheck, t: "Prevenção", sub: "em ação" },
    { icon: MessageCircle, t: "Famílias", sub: "orientadas" },
  ];
  return (
    <Slide idx={8} section="Saúde do aluno" tone="light" pad="px-[84px] pt-[126px]">
      <div className="flex items-end justify-between">
        <div>
          <R d={0}><Eyebrow dark={false} className="mb-3">Cuidado que antecipa</Eyebrow></R>
          <R d={0.08}>
            <h2 className="font-display text-[50px] font-bold tracking-[-0.015em] text-ink-900">
              Prevenir antes que o <span className="bg-gradient-to-r from-health-600 to-tech-600 bg-clip-text text-transparent">problema cresça.</span>
            </h2>
          </R>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-4 gap-5">
        {pillars.map((p, i) => (
          <R key={p.t} d={0.18 + i * 0.08}>
            <div className="h-[190px] rounded-[24px] border border-navy-700/10 bg-white/75 p-5 shadow-[0_18px_44px_-26px_rgba(14,38,68,0.3)] backdrop-blur-sm">
              <div className={cx("grid h-11 w-11 place-items-center rounded-xl border", p.ring)}>
                <p.icon className={cx("h-5 w-5", p.tint)} strokeWidth={1.9} />
              </div>
              <h3 className="mt-4 font-display text-[17.5px] font-bold leading-tight text-ink-900">{p.t}</h3>
              <p className="mt-2 text-[13.5px] leading-snug text-ink-500">{p.d}</p>
            </div>
          </R>
        ))}
      </div>

      {/* pipeline */}
      <R d={0.45}>
        <div className="relative mt-6 overflow-hidden rounded-[26px] bg-gradient-to-r from-navy-800 via-navy-700 to-health-600/80 p-[2px]">
          <div className="rounded-[24px] bg-navy-900/95 px-8 py-6">
            <div className="flex items-stretch justify-between">
              {pipe.map((s, i) => (
                <div key={s.t} className="flex flex-1 items-center">
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + i * 0.12, duration: 0.55, ease: EASE }}
                    className="flex-1 text-center"
                  >
                    <div
                      className={cx(
                        "mx-auto grid h-14 w-14 place-items-center rounded-2xl border",
                        i === pipe.length - 1 ? "border-health-400/50 bg-health-500/15" : "border-white/15 bg-white/[0.06]"
                      )}
                    >
                      <s.icon className={cx("h-6 w-6", i === pipe.length - 1 ? "text-health-300" : "text-tech-300")} strokeWidth={1.9} />
                    </div>
                    <div className="mt-2.5 font-display text-[16px] font-bold uppercase tracking-[0.06em] text-white">{s.t}</div>
                    <div className="mt-0.5 text-[12px] text-white/50">{s.sub}</div>
                  </motion.div>
                  {i < pipe.length - 1 && (
                    <motion.svg
                      width="34" height="14" viewBox="0 0 34 14"
                      className="mx-1 shrink-0 text-health-400/70"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 + i * 0.12 }}
                    >
                      <path d="M0 7 H26 M20 1 L27 7 L20 13" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                    </motion.svg>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </R>

      <R d={0.7}>
        <p className="mt-6 text-center font-display text-[28px] font-semibold text-ink-900">
          Não esperamos o problema crescer para <span className="text-health-600">começar a orientar.</span>
        </p>
      </R>
    </Slide>
  );
}
