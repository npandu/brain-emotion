import React, { useState } from "react";
import BrainSVG from "./components/BrainSVG";
import NervousSVG from "./components/NervousSVG";
import ControlPanel from "./components/ControlPanel";

/*
  Simple mapping of emotions to brain areas and nervous-system focus.
  This is illustrative — replace with more accurate mappings or a data file.
*/
const EMOTIONS = {
  "Neutral": { brain: [], nervous: [] },
  "Fear": { brain: ["amygdala", "insula"], nervous: ["sympathetic"] },
  "Joy": { brain: ["ventralStriatum", "orbitofrontal"], nervous: ["parasympathetic"] },
  "Anger": { brain: ["amygdala", "anteriorCingulate"], nervous: ["sympathetic"] },
  "Sadness": { brain: ["subgenualPFC", "insula"], nervous: ["parasympathetic"] }
};

const REGULATION_METHODS = {
  "None": { highlightNervous: false },
  "Deep Breathing": { highlightNervous: true, nervousFocus: "parasympathetic" },
  "Cold Water Face Immersion": { highlightNervous: true, nervousFocus: "parasympathetic" },
  "Fight-or-Flight Trigger": { highlightNervous: true, nervousFocus: "sympathetic" }
};

export default function App() {
  const [emotion, setEmotion] = useState("Neutral");
  const [showNervous, setShowNervous] = useState(true);
  const [regulation, setRegulation] = useState("None");

  const brainHighlights = EMOTIONS[emotion]?.brain || [];
  const regulationConfig = REGULATION_METHODS[regulation] || { highlightNervous: false };
  // if a regulation method highlights nervous system, use its focus else use emotion mapping
  const nervousFocus = regulationConfig.highlightNervous ? regulationConfig.nervousFocus : (EMOTIONS[emotion]?.nervous?.[0] || null);

  return (
    <div className="app">
      <h1>Brain & Nervous System - Emotion Visualizer</h1>
      <div className="layout">
        <div className="canvas-area">
          <div className="visual-row">
            <div className="visual-card">
              <h2>Brain (2D)</h2>
              <BrainSVG highlights={brainHighlights} />
            </div>
            <div className="visual-card">
              <h2>Nervous System (2D)</h2>
              {showNervous ? (
                <NervousSVG focus={nervousFocus} />
              ) : (
                <div className="placeholder">Nervous system hidden. Toggle to show.</div>
              )}
            </div>
          </div>
        </div>

        <div className="controls">
          <ControlPanel
            emotion={emotion}
            setEmotion={setEmotion}
            emotions={Object.keys(EMOTIONS)}
            showNervous={showNervous}
            setShowNervous={setShowNervous}
            regulation={regulation}
            setRegulation={setRegulation}
            regulations={Object.keys(REGULATION_METHODS)}
          />
          <div className="legend">
            <h3>Legend</h3>
            <ul>
              <li><span className="legend-swatch swatch-brain" /> Brain area highlighted</li>
              <li><span className="legend-swatch swatch-nervous" /> Nervous system highlighted</li>
            </ul>
          </div>
        </div>
      </div>
      <footer className="footer">
        Tip: choose a regulation method to see nervous-system-focused highlights (e.g., Deep Breathing).
      </footer>
    </div>
  );
}