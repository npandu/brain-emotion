export type NervousFocus = "sympathetic" | "parasympathetic" | null;

export const EMOTIONS: Record<
  string,
  { brain: string[]; nervous: NervousFocus[] }
> = {
  Neutral: { brain: [], nervous: [] },
  Fear: { brain: ["amygdala-left", "amygdala-right", "insula"], nervous: ["sympathetic"] },
  Joy: { brain: ["ventralStriatum", "orbitofrontal"], nervous: ["parasympathetic"] },
  Anger: { brain: ["amygdala-left", "anteriorCingulate"], nervous: ["sympathetic"] },
  Sadness: { brain: ["subgenualPFC", "insula"], nervous: ["parasympathetic"] }
};

export const REGULATION_METHODS: Record<
  string,
  { highlightNervous: boolean; nervousFocus?: NervousFocus }
> = {
  None: { highlightNervous: false },
  "Deep Breathing": { highlightNervous: true, nervousFocus: "parasympathetic" },
  "Cold Water Face Immersion": { highlightNervous: true, nervousFocus: "parasympathetic" },
  "Fight-or-Flight Trigger": { highlightNervous: true, nervousFocus: "sympathetic" }
};