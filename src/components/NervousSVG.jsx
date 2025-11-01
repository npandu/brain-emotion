import React from "react";

/*
  Simple 2D nervous system illustration with named zones:
  - sympathetic (spine and thoracic)
  - parasympathetic (vagus nerve depiction)
  This visualization highlights either sympathetic or parasympathetic focus.
*/

export default function NervousSVG({ focus = null }) {
  const symHighlighted = focus === "sympathetic";
  const paraHighlighted = focus === "parasympathetic";

  return (
    <svg viewBox="0 0 200 400" className="nervous-svg" role="img" aria-label="Nervous system illustration">
      {/* Spinal column */}
      <rect x="90" y="20" width="20" height="340" rx="10" fill="#f1f1f1" stroke="#ccc"/>

      {/* Sympathetic chain (left and right small nodes) */}
      {Array.from({ length: 8 }).map((_, i) => {
        const y = 40 + i * 36;
        return (
          <g key={i}>
            <circle cx="70" cy={y} r="8" fill={symHighlighted ? "#ff8a8a" : "#e6e6e6"} stroke="#cfcfcf" />
            <circle cx="130" cy={y} r="8" fill={symHighlighted ? "#ff8a8a" : "#e6e6e6"} stroke="#cfcfcf" />
          </g>
        );
      })}

      {/* Vagus nerve (parasympathetic) - curved lines */}
      <path d="M100 40 C20 100, 20 220, 100 300" stroke={paraHighlighted ? "#7bd389" : "#d6d6d6"} strokeWidth="6" fill="none" strokeLinecap="round"/>
      <path d="M100 40 C180 100, 180 220, 100 300" stroke={paraHighlighted ? "#7bd389" : "#d6d6d6"} strokeWidth="6" fill="none" strokeLinecap="round"/>

      {/* Head vagus terminals */}
      <circle cx="100" cy="320" r="10" fill={paraHighlighted ? "#7bd389" : "#eaeaea"} stroke="#cfcfcf" />

      <text x="10" y="380" fontSize="11" fill="#666">Sympathetic: lateral chains | Parasympathetic: vagus (green)</text>
    </svg>
  );
}