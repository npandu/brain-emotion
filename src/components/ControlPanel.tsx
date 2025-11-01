import React from "react";

type ControlPanelProps = {
  emotion: string;
  setEmotion: (e: string) => void;
  emotions: string[];
  showNervous: boolean;
  setShowNervous: (v: boolean) => void;
  regulation: string;
  setRegulation: (r: string) => void;
  regulations: string[];
};

export default function ControlPanel({
  emotion,
  setEmotion,
  emotions,
  showNervous,
  setShowNervous,
  regulation,
  setRegulation,
  regulations
}: ControlPanelProps): JSX.Element {
  return (
    <div className="control-panel">
      <div className="control-group">
        <label htmlFor="emotion-select">Emotion</label>
        <select id="emotion-select" value={emotion} onChange={(e) => setEmotion(e.target.value)}>
          {emotions.map((e) => (
            <option key={e} value={e}>
              {e}
            </option>
          ))}
        </select>
      </div>

      <div className="control-group">
        <label htmlFor="regulation-select">Regulation Method</label>
        <select id="regulation-select" value={regulation} onChange={(e) => setRegulation(e.target.value)}>
          {regulations.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      <div className="control-group">
        <label>
          <input type="checkbox" checked={showNervous} onChange={(e) => setShowNervous(e.target.checked)} />
          Show Nervous System
        </label>
      </div>
    </div>
  );
}