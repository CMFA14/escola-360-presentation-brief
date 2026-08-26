import { motion } from "framer-motion";
import {
  Award, HeartHandshake, Handshake, Check, SlidersHorizontal,
  BadgePercent, MessagesSquare, Flag, Eye, Route,
} from "lucide-react";
import { Slide, R, Eyebrow, Wordmark, cx } from "./ui";

/* ================================================================== */
/* 16 — ESCOLA PARCEIRA FUNDADORA                                     */
/* ================================================================== */
export function S16FoundingPartner() {
  const receives = [
    "Diagnóstico inicial", "Implantação completa", "Planos de ação", "Acompanhamento contínuo",
    "Saúde mental dos colaboradores", "Primeiros socorros contínuos", "Organização dos processos", "Tecnologia",
    "Painel executivo", "Indicadores", "Organização de evidências", "Acompanhamento da acreditação",
    "Suporte contínuo", "Condição diferenciada de parceria",
  ];
  const together = [
    "Primeiro caso real de implantação", "Indicadores de evolução", "Melhorias documentadas",
    "Aperfeiçoamento da tecnologia", "Experiência prática", "Material institucional", "Desenvolvimento do programa",
  ];
  const factors = ["Colaboradores", "Alunos", "Turnos", "Estrutura", "Complexidade", "Necessidades"];
  return (
    <Slide idx={15} section="Parceria fundadora" tone="light" pad="px-[84px] pb-[72px] pt-[110px]" className="flex flex-col">
      <div className="flex items-end justify-between">
        <div>
          <R d={0}><Eyebrow dark={false} className="mb-2.5">Primeira fase do programa</Eyebrow></R>
          <R d={0.08}>
            <h2 className="max-w-[900px] font-display text-[42px] font-bold leading-[1.08] tracking-[-0.015em] text-ink-900">
              Uma oportunidade de construir essa história <span className="bg-gradient-to-r from-gold-600 to-tech-600 bg-clip-text text-transparent">conosco.</span>
            </h2>
          </R>
        </div>
        <R d={0.18}>
          <div className="flex items-center gap-3 rounded-2xl border border-gold-500/50 bg-gradient-to-r from-gold-400/15 to-gold-400/5 px-5 py-3.5">
            <Award className="h-6 w-6 text-gold-600" strokeWidth={1.9} />
            <div>
              <div className="font-mono text-[9.5px] uppercase tracking-[0.28em] text-gold-600">Convite especial</div>
              <div className="font-display text-[17px] font-extrabold uppercase tracking-[0.04em] text-ink-900">Escola Parceira Fundadora</div>
            </div>
          </div>
        </R>
      </div>

      {/* offer banner */}
      <R d={0.25}>
        <div className="mt-5 flex items-center gap-6 rounded-[24px] bg-gradient-to-r from-navy-900 via-navy-800 to-navy-850 px-8 py-5 shadow-[0_26px_60px_-24px_rgba(6,20,39,0.55)]">
          <div className="flex-1">
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-health-300">Nesta parceria inicial</div>
            <div className="mt-1.5 font-display text-[26px] font-extrabold uppercase leading-tight text-white">
              Sem custo de implantação do método.
            </div>
          </div>
          <div className="h-12 w-px bg-white/15" />
          <div className="flex-1">
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/45">A escola arca apenas com</div>
            <div className="mt-1.5 font-display text-[26px] font-extrabold uppercase leading-tight">
              Assinatura mensal <span className="text-gold-300">· modalidade completa</span>
            </div>
          </div>
          <div className="shrink-0 rounded-2xl border border-white/12 bg-white/[0.06] px-5 py-3">
            <div className="mb-1.5 flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.24em] text-white/45">
              <SlidersHorizontal className="h-3 w-3" /> Valor definido após avaliação
            </div>
            <div className="flex flex-wrap gap-x-2 gap-y-1">
              {factors.map((f) => (
                <span key={f} className="rounded-md border border-white/10 bg-white/[0.05] px-2 py-[3px] text-[11px] text-white/70">{f}</span>
              ))}
            </div>
          </div>
        </div>
      </R>

      {/* two sides */}
      <div className="mt-5 flex gap-5">
        <R d={0.35} className="flex-[1.35]">
          <div className="rounded-[24px] border border-health-600/25 bg-gradient-to-b from-health-500/[0.08] to-white/70 p-6 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl border border-health-600/30 bg-health-500/15">
                <HeartHandshake className="h-5 w-5 text-health-600" strokeWidth={1.9} />
              </div>
              <h3 className="font-display text-[19px] font-extrabold uppercase tracking-[0.05em] text-ink-900">A escola recebe</h3>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-2.5">
              {receives.map((r) => (
                <div key={r} className="flex items-center gap-2.5">
                  <span className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-health-600/15">
                    <Check className="h-2.5 w-2.5 text-health-600" strokeWidth={3} />
                  </span>
                  <span className="text-[13.5px] font-medium leading-tight text-ink-700">{r}</span>
                </div>
              ))}
            </div>
          </div>
        </R>
        <R d={0.42} className="flex-1">
          <div className="rounded-[24px] border border-gold-500/30 bg-gradient-to-b from-gold-400/[0.10] to-white/70 p-6 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl border border-gold-500/40 bg-gold-400/15">
                <Handshake className="h-5 w-5 text-gold-600" strokeWidth={1.9} />
              </div>
              <h3 className="font-display text-[19px] font-extrabold uppercase tracking-[0.05em] text-ink-900">Construímos juntos</h3>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-y-2.5">
              {together.map((r) => (
                <div key={r} className="flex items-center gap-2.5">
                  <span className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-gold-500/20">
                    <Check className="h-2.5 w-2.5 text-gold-600" strokeWidth={3} />
                  </span>
                  <span className="text-[13.5px] font-medium leading-tight text-ink-700">{r}</span>
                </div>
              ))}
            </div>
          </div>
        </R>
      </div>

      <R d={0.6}>
        <p className="mt-auto pt-5 text-center font-display text-[24px] font-semibold leading-snug text-ink-900">
          A escola recebe uma implantação completa. Nós construímos uma experiência real.
          <span className="block bg-gradient-to-r from-health-600 to-gold-600 bg-clip-text text-transparent">
            Juntos, uma nova referência de gestão escolar.
          </span>
        </p>
      </R>
    </Slide>
  );
}

/* ================================================================== */
/* 17 — POR QUE ENTRAR AGORA                                          */
/* ================================================================== */
export function S17WhyNow() {
  const cards = [
    { n: "01", icon: BadgePercent, t: "Condição diferenciada", d: "Acesso à modalidade completa em condição especial." },
    { n: "02", icon: MessagesSquare, t: "Participação", d: "Contribuir para o aperfeiçoamento das ferramentas." },
    { n: "03", icon: Flag, t: "Pioneirismo", d: "Posicionamento como escola aberta à saúde, tecnologia e inovação." },
    { n: "04", icon: Eye, t: "Visibilidade", d: "Com autorização, sua evolução pode compor o portfólio do Escola 360°." },
    { n: "05", icon: Route, t: "Acompanhamento", d: "A parceria continua depois da implantação." },
  ];
  return (
    <Slide idx={16} section="Por que agora" tone="dark" pad="px-[84px] pb-[76px] pt-[126px]" className="flex flex-col">
      <R d={0}><Eyebrow className="mb-3">O momento</Eyebrow></R>
      <R d={0.08}>
        <h2 className="max-w-[1080px] font-display text-[48px] font-bold leading-[1.07] tracking-[-0.015em]">
          Quem começa conosco ajuda a construir <span className="bg-gradient-to-r from-tech-300 to-gold-300 bg-clip-text text-transparent">o futuro do programa.</span>
        </h2>
      </R>

      <div className="mt-12 grid grid-cols-5 gap-4">
        {cards.map((c, i) => (
          <R key={c.n} d={0.22 + i * 0.08}>
            <div className="group relative h-[330px] overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-tech-400/40 hover:bg-white/[0.07]">
              <span className="text-outline-light absolute -right-1 -top-3 font-display text-[92px] font-extrabold leading-none opacity-60">
                {c.n}
              </span>
              <div className="relative grid h-12 w-12 place-items-center rounded-2xl border border-tech-400/25 bg-tech-500/10">
                <c.icon className="h-[22px] w-[22px] text-tech-300" strokeWidth={1.9} />
              </div>
              <h3 className="relative mt-6 font-display text-[19.5px] font-bold uppercase leading-tight tracking-[0.03em]">{c.t}</h3>
              <p className="relative mt-2.5 text-[13.5px] leading-snug text-white/55">{c.d}</p>
              <div className="absolute inset-x-6 bottom-6 h-px bg-gradient-to-r from-tech-400/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </div>
          </R>
        ))}
      </div>

      <R d={0.75}>
        <p className="mt-auto max-w-[1150px] pt-10 font-serif text-[27px] italic leading-snug text-white/75">
          &ldquo;Mais do que entrar em um programa, a escola participa da construção de
          <span className="text-health-300"> uma nova forma de pensar a gestão escolar.</span>&rdquo;
        </p>
      </R>
    </Slide>
  );
}

/* ================================================================== */
/* 18 — FECHAMENTO                                                    */
/* ================================================================== */
export function S18Closing() {
  const rows = [
    ["01", "Cuidar das pessoas", "text-health-300"],
    ["02", "Organizar processos", "text-tech-300"],
    ["03", "Transformar dados em decisões", "text-white"],
    ["04", "Mostrar resultados", "text-white"],
    ["05", "Evoluir continuamente", "text-gold-300"],
  ] as const;
  return (
    <Slide idx={17} section="Fechamento" tone="dark" pad="px-[84px] pt-[110px]" className="flex flex-col">
      <div className="mx-auto flex h-full w-full max-w-[1160px] flex-col">
        <R d={0}><Eyebrow className="mb-3 flex items-center justify-center">Para lembrar</Eyebrow></R>
        <R d={0.08}>
          <h2 className="text-center font-display text-[38px] font-semibold leading-[1.15] tracking-[-0.01em]">
            Toda escola já faz muitas coisas para cuidar.
            <span className="block bg-gradient-to-r from-tech-300 to-health-300 bg-clip-text text-transparent">
              Nós queremos ajudar a conectar tudo isso.
            </span>
          </h2>
        </R>

        <div className="mt-8 border-t border-white/10">
          {rows.map(([n, label, color], i) => (
            <motion.div
              key={n}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 + i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-6 border-b border-white/10 py-[13px]"
            >
              <span className="font-mono text-[12px] tracking-[0.2em] text-white/30">{n}</span>
              <span className={cx("font-display text-[27px] font-extrabold uppercase tracking-[0.05em]", color)}>{label}</span>
              <span className="ml-auto h-px w-24 bg-gradient-to-r from-transparent to-white/20" />
            </motion.div>
          ))}
        </div>

        <R d={0.7}>
          <p className="mx-auto mt-7 max-w-[880px] text-center font-serif text-[25px] italic leading-snug text-white/80">
            &ldquo;A melhor escola não é aquela que nunca encontra algo para melhorar.<br />
            <span className="text-gold-300">É aquela que escolhe continuar evoluindo.</span>&rdquo;
          </p>
        </R>

        <div className="mt-auto flex flex-col items-center pb-6 pt-6">
          <R d={0.85} y={12}>
            <Wordmark dark size="lg" />
          </R>
          <R d={0.92} y={10}>
            <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.4em] text-white/40">
              Saúde · Segurança · Inovação · Tecnologia
            </div>
          </R>
          <R d={1} y={10}>
            <div className="mt-6 h-px w-40 bg-gradient-to-r from-transparent via-gold-400/60 to-transparent" />
          </R>
          <R d={1.05} y={10}>
            <p className="mt-5 font-display text-[26px] font-bold tracking-tight">
              Escolas inteligentes ajudam a construir <span className="bg-gradient-to-r from-tech-300 to-gold-300 bg-clip-text text-transparent">cidades inteligentes.</span>
            </p>
          </R>
        </div>
      </div>
    </Slide>
  );
}
