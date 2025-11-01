import React from "react";

type BrainSVGProps = {
  highlights?: string[];
};

/*
  A more anatomically-inspired simplified brain SVG.
  Each meaningful region has an id that matches mapping keys in data/mappings.ts
*/
export default function BrainSVG({ highlights = [] }: BrainSVGProps): JSX.Element {
  const isHighlighted = (id: string) => highlights.includes(id);
  const brainFill = (id: string, defaultColor = "#eee", highlightedColor = "#ffb86b") =>
    isHighlighted(id) ? highlightedColor : defaultColor;

  return (
    <svg viewBox="0 0 500 320" className="brain-svg" role="img" aria-label="Brain illustration">
      {/* outer cortex silhouette */}
      <path
        d="M50 160 C40 110, 80 40, 170 40 C220 40, 260 60, 290 55 C360 45, 420 90, 440 140 C460 200, 430 260, 350 280 C300 295, 220 305, 170 290 C120 275, 70 230, 60 190 Z"
        fill="#f6f6fb"
        stroke="#cfcfd6"
      />

      {/* orbitofrontal cortex (front lower) */}
      <path
        id="orbitofrontal"
        d="M120 150 q30 -40 120 -20 q20 10 10 30 q-40 20 -130 0 z"
        fill={brainFill("orbitofrontal", "#eae8ff", "#ffd26b")}
        stroke="#d6d6e6"
      />

      {/* ventral striatum (central) */}
      <ellipse
        id="ventralStriatum"
        cx="255"
        cy="170"
        rx="22"
        ry="14"
        fill={brainFill("ventralStriatum", "#eaeaea", "#ffd76b")}
        stroke="#d6d6d6"
      />

      {/* amygdala (left and right) */}
      <ellipse
        id="amygdala-left"
        cx="205"
        cy="190"
        rx="16"
        ry="12"
        fill={brainFill("amygdala-left", "#e9e9e9", "#ff7b7b")}
        stroke="#d6d6d6"
      />
      <ellipse
        id="amygdala-right"
        cx="305"
        cy="190"
        rx="16"
        ry="12"
        fill={brainFill("amygdala-right", "#e9e9e9", "#ff7b7b")}
        stroke="#d6d6d6"
      />

      {/* insula (fold) */}
      <path
        id="insula"
        d="M230 140 q10 12 -2 30 q-12 18 -16 6 q-4 -12 6 -28 q8 -12 12 -8z"
        fill={brainFill("insula", "#efeefe", "#ff9fb1")}
        stroke="#d6d6d6"
      />

      {/* anterior cingulate (upper central band) */}
      <rect
        id="anteriorCingulate"
        x="200"
        y="80"
        width="100"
        height="22"
        rx="11"
        fill={brainFill("anteriorCingulate", "#f0f0f0", "#ffd36b")}
        stroke="#d6d6d6"
      />

      {/* subgenual PFC (ventral frontal) */}
      <rect
        id="subgenualPFC"
        x="190"
        y="120"
        width="60"
        height="18"
        rx="8"
        fill={brainFill("subgenualPFC", "#f0f0f0", "#b4d4ff")}
        stroke="#d6d6d6"
      />

      <text x="30" y="300" fontSize="11" fill="#777">
        Simplified anatomical brain regions (data-driven IDs)
      </text>
    </svg>
  );
}