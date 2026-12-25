import { useEffect, useRef } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { distance, modes } from "../lib/modes";

const STEP = 19; // degrees between two modes

function Label({ mode, i, turn, active, onPick }) {
  const offset = useTransform(turn, (value) => distance(i, value));
  const angle = useTransform(offset, (value) => (value * STEP * Math.PI) / 180);
  // Placed on the rim: --r is the distance from the middle of the dial.
  const right = useTransform(angle, (value) => `calc(var(--r) * ${Math.cos(value)})`);
  const top = useTransform(angle, (value) => `calc(50% + var(--r) * ${Math.sin(value)})`);
  const opacity = useTransform(offset, (value) => Math.max(0, Math.min(1, (3.45 - Math.abs(value)) * 3)));

  return (
    <motion.button
      type="button"
      style={{ right, top, opacity }}
      className={active ? "is-on" : undefined}
      aria-current={active || undefined}
      onClick={onPick}
    >
      {mode.label}
    </motion.button>
  );
}

// The mode dial. Drag it, press a label, scroll, or use the up and down keys.
function Dial({ current, pick }) {
  const reducedMotion = useReducedMotion();
  const turn = useMotionValue(current); // counts on past the last mode
  const hold = useRef(null);
  const rotate = useTransform(turn, (value) => value * STEP);

  useEffect(() => {
    if (hold.current) return;
    const from = turn.get();
    const target = from + distance(current, from);
    const spin = animate(turn, target, reducedMotion
      ? { duration: 0 }
      : { type: "spring", stiffness: 130, damping: 17 });
    return () => spin.stop();
  }, [current, turn, reducedMotion]);

  const wrap = (value) => ((Math.round(value) % modes.length) + modes.length) % modes.length;
  const release = () => {
    if (!hold.current) return;
    hold.current = null;
    const next = wrap(turn.get());
    if (next !== current) pick(next);
    else animate(turn, Math.round(turn.get()), { type: "spring", stiffness: 200, damping: 20 });
  };

  return (
    <nav className="dial" aria-label="Modes">
      <motion.div
        className="dial-wheel"
        style={{ rotate }}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          hold.current = { y: event.clientY, from: turn.get() };
          turn.stop();
        }}
        onPointerMove={(event) => {
          if (hold.current) turn.set(hold.current.from + (event.clientY - hold.current.y) / 90);
        }}
        onPointerUp={release}
        onPointerCancel={release}
      />
      <div className="dial-face" />
      <div className="dial-mark" />
      {modes.map((mode, i) => (
        <Label
          key={mode.id}
          mode={mode}
          i={i}
          turn={turn}
          active={i === current}
          onPick={() => pick(i)}
        />
      ))}
    </nav>
  );
}

export default Dial;
