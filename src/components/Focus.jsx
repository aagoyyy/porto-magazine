import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const spring = { stiffness: 170, damping: 24 };

// The autofocus frame. It rests on the subject and follows a mouse; `lock`
// changes whenever it should snap into focus again.
function Focus({ rest, lock }) {
  const reducedMotion = useReducedMotion();
  const x = useMotionValue(rest[0] * 100);
  const y = useMotionValue(rest[1] * 100);
  const smoothX = useSpring(x, spring);
  const smoothY = useSpring(y, spring);
  const [restX, restY] = rest;

  useEffect(() => {
    let timer;
    const home = () => {
      x.set(restX * 100);
      y.set(restY * 100);
    };
    home();
    if (reducedMotion) return;
    const onMove = (event) => {
      if (event.pointerType === "touch" && event.type === "pointermove") return;
      // It stays on the picture and leaves the controls alone.
      if (!event.target.closest?.("[data-picture]")) return;
      x.set((event.clientX / window.innerWidth) * 100);
      y.set((event.clientY / window.innerHeight) * 100);
      clearTimeout(timer);
      timer = setTimeout(home, 2600);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
    };
  }, [restX, restY, reducedMotion, x, y]);

  return (
    <motion.div className="focus" style={{ "--x": smoothX, "--y": smoothY }} aria-hidden="true">
      <motion.div
        key={lock}
        className="focus-frame"
        initial={{ scale: 1.5, color: "#ffffff" }}
        animate={{ scale: [1.5, 0.92, 1], color: ["#ffffff", "#ffffff", "#ffc53d"] }}
        transition={{ duration: 0.75, times: [0, 0.65, 1] }}
      >
        <i />
        <i />
        <i />
        <i />
      </motion.div>
    </motion.div>
  );
}

export default Focus;
