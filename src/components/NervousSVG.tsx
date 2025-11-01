import React from "react";
import { NervousFocus } from "../data/mappings";

type NervousSVGProps = {
  focus?: NervousFocus | null;
};

/*
  A more illustrative nervous-system diagram.
  Regions/IDs:
  - sympathetic-chain-left / sympathetic-chain-right (many nodes)
  - vagus-left / vagus-right
  - vagal-terminal
*/
export default function NervousSVG({ focus = null }: NervousSVGProps): JSX.Element {
  const symHighlighted = focus === "sympathetic";
  const paraHighlighted = focus === "parasympathetic";

  const symColor = symHighlighted ? "#ff8a8a" : "#e6e6e6";
  const paraColor = paraHighlighted ? "#7bd389" : "#d6d6d6";

  return (
    <svg viewBox="0 0 240 480" className="nervous-svg" role="img" aria-label="Nervous system illustration">
      {/* spinal column */}
      <rect x="108" y="20" width="24" height="420" rx="12" fill="#f3f3f6" stroke="#ddd" />

      {/* sympathetic chain nodes (left + right) */}
      {Array.from({ length: 10 }).map((_, i) => {
        const y = 40 + i * 36;
        return (
          <g key={i}>
            <circle id={`sympathetic-left-${i}`} cx="80" cy={y} r="8" fill={symColor} stroke="#cfcfcf" />
            <circle id={`sympathetic-right-${i}`} cx="160" cy={y} r="8" fill={symColor} stroke="#cfcfcf" />
          </g>
        );
      })}

      {/* vagus nerves (parasympathetic) - long curved paths */}
      <path
        id="vagus-left"
        d="M120 40 C36 110, 36 260, 120 360"
        stroke={paraColor}
        strokeWidth="8"
        fill="none"
        strokeLinecap="round"
      />
      <path
        id="vagus-right"
        d="M120 40 C204 110, 204 260, 120 360"
        stroke={paraColor}
        strokeWidth="8"
        fill="none"
        strokeLinecap="round"
      />

      <circle id="vagal-terminal" cx="120" cy="380" r="12" fill={paraColor} stroke="#cfcfcf" />

      <text x="10" y="460" fontSize="11" fill="#666">
        Sympathetic chains (lateral nodes) | Parasympathetic: vagus nerves (green)
      </text>
    </svg>
  );
}