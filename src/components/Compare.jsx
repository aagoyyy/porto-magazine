import { useRef, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { compare } from "../data/profile";

// Fills the viewfinder: the raw frame left of the line, the finished one right.
function Compare() {
  const [at, setAt] = useState(56);
  const held = useRef(false);
  const set = (value) => setAt(Math.max(4, Math.min(96, value)));

  return (
    <div className={`compare${compare.isSample ? " is-sample" : ""}`} style={{ "--at": `${at}%` }}>
      <img className="before" src={compare.before} alt="The frame before editing" draggable="false" />
      <img className="after" src={compare.after} alt="The same frame after editing" draggable="false" />
      <div
        className="compare-line"
        role="slider"
        tabIndex={0}
        aria-label="Compare before and after"
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={Math.round(at)}
        onPointerDown={(event) => {
          event.stopPropagation();
          event.currentTarget.setPointerCapture(event.pointerId);
          held.current = true;
        }}
        onPointerMove={(event) => {
          if (held.current) set((event.clientX / window.innerWidth) * 100);
        }}
        onPointerUp={() => {
          held.current = false;
        }}
        onPointerCancel={() => {
          held.current = false;
        }}
        onKeyDown={(event) => {
          const step = { ArrowRight: 4, ArrowLeft: -4 }[event.key];
          if (!step) return;
          event.preventDefault();
          event.stopPropagation();
          set(at + step);
        }}
      >
        <ChevronsLeftRight aria-hidden="true" />
      </div>
    </div>
  );
}

export default Compare;
