import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { readVideo } from "../lib/video";

const isFile = (url) => readVideo(url).kind === "file";

// Works out what fills the screen: a moving clip where there is one, and for a
// vertical video on a wide screen the upright clip over its own blur.
function pick(video, upright, wide) {
  const still = video.image || readVideo(video.url).image;
  const file = isFile(video.url) ? video.url : null;
  if (!wide && !upright && video.backdrop) {
    return { clip: video.backdrop[0], still: video.backdrop[1] };
  }
  return { clip: file, still, column: !wide && !upright };
}

function Layer({ clip, still, column, playing, playerRef }) {
  const reducedMotion = useReducedMotion();
  const node = useRef(null);

  useEffect(() => {
    const video = node.current;
    if (!video) return;
    playerRef.current = video;
    if (playing && !reducedMotion) video.play().catch(() => {});
    else video.pause();
  }, [playing, reducedMotion, playerRef]);

  const picture = clip ? (
    <video ref={node} src={clip} poster={still || undefined} muted loop playsInline preload="auto" />
  ) : (
    still && <img src={still} alt="" />
  );
  return column ? (
    <>
      {still && <img className="spill" src={still} alt="" />}
      <div className="column">{picture}</div>
    </>
  ) : (
    picture
  );
}

// The picture in the viewfinder. Every change pulls focus: blurred, then sharp.
function Backdrop({ video, wide, upright, playing, look, playerRef }) {
  const reducedMotion = useReducedMotion();
  const picture = pick(video, upright, wide);
  const soft = reducedMotion ? "blur(0px)" : "blur(26px)";

  return (
    <div className={`backdrop look-${look}`} aria-hidden="true">
      <AnimatePresence initial={false}>
        <motion.div
          key={(picture.clip || picture.still) + video.title}
          className="layer"
          initial={{ opacity: 0, filter: soft, scale: 1.12 }}
          animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, delay: 0.25 } }}
          transition={{
            opacity: { duration: 0.3 },
            default: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
          }}
        >
          <Layer {...picture} playing={playing} playerRef={playerRef} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default Backdrop;
