import React from "react";

/*
  Simple illustrative SVG brain with named regions:
  - amygdala
  - insula
  - ventralStriatum
  - orbitofrontal
  - anteriorCingulate
  - subgenualPFC

  Each region is a simple shape — replace with detailed SVG for production.
*/

export default function BrainSVG({ highlights = [] }) {
  const isHighlighted = (name) => highlights.includes(name);

  return (
    <svg viewBox="0 0 400 250" className="brain-svg" role="img" aria-label="Brain illustration">
      {/* Brain outline */}
      <ellipse cx="200" cy="125" rx="180" ry="100" fill="#f3f3f9" stroke="#bbb" />

      {/* Orbitofrontal (front lower) */}
      <path id="orbitofrontal" d="M120 120 q40 -60 160 0 v20 q-80 20 -160 -20 z"
        fill={isHighlighted("orbitofrontal") ? "#ffb86b" : "#eee"} stroke="#cfcfcf"/>

      {/* Ventral striatum (central) */}
      <circle id="ventralStriatum" cx="200" cy="140" r="18"
        fill={isHighlighted("ventralStriatum") ? "#ffd76b" : "#ddd"} stroke="#cfcfcf"/>

      {/* Amygdala (left & right small ovals) */}
      <ellipse id="amygdala-left" cx="165" cy="155" rx="14" ry="10"
        fill={isHighlighted("amygdala") ? "#ff6b6b" : "#ddd"} stroke="#cfcfcf"/>
      <ellipse id="amygdala-right" cx="235" cy="155" rx="14" ry="10"
        fill={isHighlighted("amygdala") ? "#ff6b6b" : "#ddd"} stroke="#cfcfcf"/>

      {/* Insula (inner folds) */}
      <path id="insula" d="M190 100 q10 10 0 30 q-10 10 -10 0 q0 -20 10 -30 z"
        fill={isHighlighted("insula") ? "#ff9fb1" : "#e8e8e8"} stroke="#cfcfcf"/>

      {/* Anterior cingulate (upper-central band) */}
      <rect id="anteriorCingulate" x="150" y="70" width="100" height="18"
        rx="9" fill={isHighlighted("anteriorCingulate") ? "#ffd36b" : "#eee"} stroke="#cfcfcf"/>

      {/* Subgenual PFC (front area) */}
      <rect id="subgenualPFC" x="170" y="90" width="60" height="18"
        rx="8" fill={isHighlighted("subgenualPFC") ? "#b4d4ff" : "#eee"} stroke="#cfcfcf"/>

      {/* Labels (small) */}
      <text x="60" y="220" fontSize="10" fill="#777">Simple illustrative brain regions</text>
    </svg>
  );
}