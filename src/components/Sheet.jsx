import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";

// One leaf: a page on its front and, in a spread, another on its back.
// `turned` is 0 when it lies on the right and 1 once it is over on the left.
function Sheet({ index, count, turned, delay, pull, front, back, onSettled }) {
  const reducedMotion = useReducedMotion();
  const amount = useMotionValue(turned);
  const settled = useRef(onSettled);

  useEffect(() => {
    settled.current = onSettled;
  });

  // While a finger holds the leaf it follows; otherwise it falls into place.
  useEffect(() => {
    if (pull !== null) {
      amount.set(pull);
      return;
    }
    if (amount.get() === turned) return;
    const falling = animate(amount, turned, {
      duration: reducedMotion ? 0 : 0.85,
      delay: reducedMotion ? 0 : delay,
      ease: [0.45, 0.05, 0.25, 1],
      onComplete: () => settled.current(),
    });
    return () => falling.stop();
  }, [amount, turned, pull, delay, reducedMotion]);

  const rotateY = useTransform(amount, [0, 1], [0, -180]);
  // Halfway over, the pile it belongs to changes sides.
  const zIndex = useTransform(amount, (value) => (value > 0.5 ? index : count * 2 - index));
  const shade = useTransform(amount, [0, 0.5, 1], [0, 0.42, 0]);

  return (
    <motion.div className="sheet" style={{ rotateY, zIndex }}>
      <div className="face is-front">
        {front}
        <motion.div className="shade" style={{ opacity: shade }} />
      </div>
      <div className="face is-back">
        {back}
        <motion.div className="shade" style={{ opacity: shade }} />
      </div>
    </motion.div>
  );
}

export default Sheet;
