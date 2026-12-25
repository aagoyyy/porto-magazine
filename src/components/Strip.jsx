import { useEffect, useRef } from "react";
import { modes } from "../lib/modes";

// The dial on a phone: a row of modes with the current one in the middle.
function Strip({ current, pick }) {
  const row = useRef(null);

  useEffect(() => {
    const place = () => {
      const label = row.current.children[current];
      row.current.style.transform = `translateX(${-(label.offsetLeft + label.offsetWidth / 2)}px)`;
    };
    place();
    document.fonts.ready.then(place);
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [current]);

  return (
    <nav className="strip" aria-label="Modes">
      <div ref={row}>
        {modes.map((mode, i) => (
          <button
            type="button"
            key={mode.id}
            className={i === current ? "is-on" : undefined}
            aria-current={i === current || undefined}
            onClick={() => pick(i)}
          >
            {mode.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

export default Strip;
