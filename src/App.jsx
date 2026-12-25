import { useEffect, useEffectEvent, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Grid3x3 } from "lucide-react";
import Backdrop from "./components/Backdrop";
import Compare from "./components/Compare";
import Dial from "./components/Dial";
import Focus from "./components/Focus";
import { Meter, Timecode } from "./components/Meter";
import Player from "./components/Player";
import Strip from "./components/Strip";
import { about } from "./data/profile";
import { showreel, work } from "./data/work";
import { getMeta, paths } from "./lib/meta";
import { modes } from "./lib/modes";
import { About, Contact, Intro, Kind, Process } from "./views/panels";

const onServer = typeof window === "undefined";
const measure = () => ({
  narrow: window.innerWidth < 820 && window.innerHeight > window.innerWidth,
  upright: window.innerHeight > window.innerWidth,
});
const looks = ["natural", "warm", "cold", "mono"];
const find = (id) => modes.findIndex((mode) => mode.id === id);
const last = work.at(-1);

const panel = (id, props) => {
  const item = work.find(({ slug }) => slug === id);
  if (item) return <Kind item={item} {...props} />;
  return { intro: <Intro {...props} />, process: <Process {...props} />, about: <About {...props} />, contact: <Contact {...props} /> }[id];
};

function App({ path }) {
  const lost = !paths.includes(path);
  const [current, setCurrent] = useState(() => Math.max(0, modes.findIndex(({ id }) => path === `/work/${id}`)));
  const [arrived, setArrived] = useState(!path.startsWith("/work/") || lost); // before the dial is first turned
  const [index, setIndex] = useState(0);
  const [{ narrow, upright }, setScreen] = useState(() => (onServer ? {} : measure()));
  const [grid, setGrid] = useState(false);
  const [look, setLook] = useState(0);
  const [refocus, setRefocus] = useState(0);
  const [playing, setPlaying] = useState(null);
  const player = useRef(null);
  const record = useRef(null);
  const swipe = useRef(null);
  const turnedAt = useRef(0);

  const mode = modes[current];
  const view = arrived ? "intro" : mode.id;
  const videos = arrived ? [showreel] : (mode.item?.videos ?? []);
  const video = videos[index] ?? showreel;
  const isWork = arrived || Boolean(mode.item);

  // What the lens is pointed at in each mode.
  const scene = isWork
    ? { video, wide: video.wide || mode.item?.wide }
    : view === "about"
      ? {
          video: {
            title: "about",
            url: "",
            image: about.photo,
            backdrop: about.photoWide && [null, about.photoWide],
          },
        }
      : { video: last.videos.at(-1) ?? showreel, wide: true };

  const pick = (next) => {
    setCurrent(((next % modes.length) + modes.length) % modes.length);
    setArrived(false);
    setIndex(0);
  };
  const show = (next) => {
    if (videos.length > 1) setIndex((next + videos.length) % videos.length);
  };
  const home = () => {
    setCurrent(0);
    setIndex(0);
    setArrived(true);
  };

  useEffect(() => {
    document.title = lost && arrived
      ? getMeta(path).title
      : getMeta(mode.item && !arrived ? `/work/${mode.id}` : "/").title;
  }, [path, lost, arrived, mode]);

  useEffect(() => {
    const onResize = () => setScreen(measure());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const onKey = useEffectEvent((event) => {
    if (playing || event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key === "ArrowDown") pick(arrived ? 0 : current + 1);
    else if (event.key === "ArrowUp") pick(current - 1);
    else if (event.key === "ArrowRight") show(index + 1);
    else if (event.key === "ArrowLeft") show(index - 1);
    else return;
    event.preventDefault();
  });
  // One notch of the dial for every push of the wheel.
  const onWheel = useEffectEvent((event) => {
    if (playing || Math.abs(event.deltaY) < 12) return;
    const text = event.target.closest?.(".panel");
    if (text && text.scrollHeight > text.clientHeight + 1) return;
    if (event.timeStamp - turnedAt.current < 480) return;
    turnedAt.current = event.timeStamp;
    if (event.deltaY > 0) pick(arrived ? 0 : current + 1);
    else pick(current - 1);
  });
  useEffect(() => {
    const key = (event) => onKey(event);
    const wheel = (event) => onWheel(event);
    window.addEventListener("keydown", key);
    window.addEventListener("wheel", wheel, { passive: true });
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("wheel", wheel);
    };
  }, []);

  if (onServer) {
    // For search engines: everything there is to read, on one page.
    const ids = path === "/" ? ["intro", ...modes.map(({ id }) => id)] : [lost ? "intro" : mode.id];
    return (
      <main className="camera">
        {ids.map((id, i) => (
          <section key={id}>{panel(id, { as: i ? "h2" : "h1", index: 0 })}</section>
        ))}
      </main>
    );
  }

  const start = (which) => {
    const box = record.current.getBoundingClientRect();
    setPlaying({
      video: which,
      origin: `${box.left + box.width / 2}px ${box.top + box.height / 2}px`,
    });
  };

  return (
    <main className={`camera view-${view} ${isWork ? "is-work" : "is-text"}${narrow ? " is-narrow" : ""}`}>
      <Backdrop
        {...scene}
        upright={upright}
        playing={!playing}
        look={looks[look]}
        playerRef={player}
      />
      {view === "process" && <Compare />}
      <div className="shade" aria-hidden="true" />

      {/* The picture itself: press to refocus, swipe to turn the dial */}
      <div
        className="picture"
        data-picture
        onPointerDown={(event) => {
          swipe.current = { x: event.clientX, touch: event.pointerType !== "mouse" };
        }}
        onPointerUp={(event) => {
          const moved = event.clientX - (swipe.current?.x ?? event.clientX);
          if (swipe.current?.touch && Math.abs(moved) > 45) {
            pick(moved < 0 ? (arrived ? 0 : current + 1) : current - 1);
          } else setRefocus(refocus + 1);
          swipe.current = null;
        }}
      >
        <AnimatePresence>
          {refocus > 0 && isWork && (
            <motion.div
              key={refocus}
              className="breath"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            />
          )}
        </AnimatePresence>
      </div>
      {grid && <div className="grid" aria-hidden="true" />}
      <div className="corners" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      {isWork && (
        <Focus rest={narrow ? [0.5, 0.31] : (video.focus ?? [0.55, 0.4])} lock={`${view}${index}${refocus}`} />
      )}

      <header className="top">
        <button type="button" className="logo" onClick={home}>
          Agoyy
        </button>
        <Timecode />
        <nav aria-label="Shortcuts">
          <button type="button" onClick={() => pick(find("about"))}>
            About
          </button>
          <button type="button" onClick={() => pick(find("contact"))}>
            Contact
          </button>
        </nav>
      </header>

      <AnimatePresence mode="wait" initial={false}>
        <motion.section
          key={view}
          className="panel"
          aria-live="polite"
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18, transition: { duration: 0.16 } }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {lost && arrived && <p className="lost">That page is out of frame. Start here instead.</p>}
          {panel(view, { as: "h1", index, show })}
        </motion.section>
      </AnimatePresence>

      {narrow ? <Strip current={current} pick={pick} /> : <Dial current={current} pick={pick} />}

      <div className="shutter">
        <button type="button" className="round" aria-label="Previous video" disabled={videos.length < 2} onClick={() => show(index - 1)}>
          <ChevronLeft size={26} />
        </button>
        <button
          type="button"
          className="record"
          ref={record}
          aria-label={`Play ${video.title}`}
          onClick={() => start(video)}
        >
          <i />
        </button>
        <button type="button" className="round" aria-label="Next video" disabled={videos.length < 2} onClick={() => show(index + 1)}>
          <ChevronRight size={26} />
        </button>
      </div>

      <footer className="bottom">
        <Meter playerRef={player} />
        {isWork && (
          <p>
            <b>{video.title}</b>
            {video.note && <span>{video.note}</span>}
            {videos.length > 1 && (
              <span>
                {index + 1} of {videos.length}
              </span>
            )}
          </p>
        )}
        <div>
          <button type="button" aria-pressed={grid} onClick={() => setGrid(!grid)}>
            <Grid3x3 size={20} aria-hidden="true" /> Grid
          </button>
          <button type="button" onClick={() => setLook((look + 1) % looks.length)}>
            Look: {looks[look]}
          </button>
        </div>
      </footer>

      {playing && <Player {...playing} close={() => setPlaying(null)} />}
    </main>
  );
}

export default App;
