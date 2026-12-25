import { useRef, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { compare } from "../data/profile";

// Drag the line to see a frame before and after the edit.
function Compare() {
  const [at, setAt] = useState(50);
  const [dragging, setDragging] = useState(false);
  const frame = useRef(null);
  const set = (value) => setAt(Math.max(0, Math.min(100, value)));
  const move = (event) => {
    const box = frame.current.getBoundingClientRect();
    set(((event.clientX - box.left) / box.width) * 100);
  };

  return (
    <div
      className={`compare${compare.isSample ? " is-sample" : ""}`}
      ref={frame}
      data-still // dragging here must not turn the page
      style={{ "--at": `${at}%` }}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        setDragging(true);
        move(event);
      }}
      onPointerMove={(event) => dragging && move(event)}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
    >
      <img className="before" src={compare.before} alt="The frame before editing" draggable="false" />
      <img className="after" src={compare.after} alt="The same frame after editing" draggable="false" />
      <div
        className="compare-handle"
        role="slider"
        tabIndex={0}
        aria-label="Compare before and after"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(at)}
        onKeyDown={(event) => {
          const step = { ArrowRight: 5, ArrowLeft: -5 }[event.key];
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
