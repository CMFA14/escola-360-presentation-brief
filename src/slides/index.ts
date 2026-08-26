import type { ComponentType } from "react";
import { S01Cover, S02Why, S03Partnership } from "./open";
import { S04Foundations, S05Method, S06Scope } from "./foundation";
import { S07Mental, S08FirstAid, S09Students } from "./care";
import { S10Practice, S11Tech, S12Accreditation } from "./system";
import { S13Benefits, S14SmartCity, S15Ecosystem } from "./value";
import { S16FoundingPartner, S17WhyNow, S18Closing } from "./partner";

export interface DeckEntry {
  id: string;
  section: string;
  C: ComponentType;
}

export const DECK: DeckEntry[] = [
  { id: "capa", section: "Abertura", C: S01Cover },
  { id: "por-que", section: "Por que existe", C: S02Why },
  { id: "parceria", section: "Uma parceria", C: S03Partnership },
  { id: "base", section: "Nossa base", C: S04Foundations },
  { id: "metodo", section: "O método", C: S05Method },
  { id: "olhar", section: "Olhar 360°", C: S06Scope },
  { id: "saude-mental", section: "Saúde mental", C: S07Mental },
  { id: "socorros", section: "Primeiros socorros", C: S08FirstAid },
  { id: "alunos", section: "Saúde do aluno", C: S09Students },
  { id: "pratica", section: "Do PGR à prática", C: S10Practice },
  { id: "tecnologia", section: "Tecnologia", C: S11Tech },
  { id: "acreditacao", section: "Acreditação", C: S12Accreditation },
  { id: "ganhos", section: "O que a escola ganha", C: S13Benefits },
  { id: "cidade", section: "Visão de futuro", C: S14SmartCity },
  { id: "ecossistema", section: "O ecossistema", C: S15Ecosystem },
  { id: "fundadora", section: "Parceria fundadora", C: S16FoundingPartner },
  { id: "agora", section: "Por que agora", C: S17WhyNow },
  { id: "fechamento", section: "Fechamento", C: S18Closing },
];
