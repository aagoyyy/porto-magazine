import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Player from "./components/Player";
import Sheet from "./components/Sheet";
import { getMeta, paths } from "./lib/meta";
import { pages } from "./pages/pages";

const NARROW = 820;
const onServer = typeof window === "undefined";
const isNarrow = () => window.innerWidth < NARROW;

// Page numbers count from 0 here. In a spread, leaf n carries pages 2n and
// 2n+1; on a phone every page is a leaf of its own.
const toStop = (page, narrow) => (narrow ? page : Math.ceil(page / 2));

function Page({ page, number, playing, open, goTo, shown }) {
  return (
    <section
      className={`page page-${page.name} ${number % 2 ? "is-left" : "is-right"}`}
      aria-label={`Page ${number + 1}, ${page.label}`}
      inert={!shown}
    >
      {page.render({ playing, open, goTo })}
      {!["cover", "back", "photo", "full", "portrait"].includes(page.name) && (
        <footer>
          <span>{number + 1}</span>
          <span>{page.label}</span>
        </footer>
      )}
    </section>
  );
}

function App({ path }) {
  const lost = !paths.includes(path);
  const [narrow, setNarrow] = useState(() => !onServer && isNarrow());
  const [stop, setStop] = useState(() => {
    const page = pages.findIndex(({ slug }) => slug && path === `/work/${slug}`);
    return page > 0 ? toStop(page, !onServer && isNarrow()) : 0;
  });
  // The leaves between here and the last stop turn one after another.
  const [from, setFrom] = useState(stop);
  const [video, setVideo] = useState(null);
  const [pull, setPull] = useState(null);
  const [turning, setTurning] = useState(false);
  const hold = useRef(null);
  const book = useRef(null);

  const leaves = useMemo(() => {
    const all = pages.map((page, number) => ({ page, number }));
    if (narrow) return all.map((front) => [front, null]);
    return all.filter((_, i) => i % 2 === 0).map((front, i) => [front, all[i * 2 + 1]]);
  }, [narrow]);
  const end = narrow ? leaves.length - 1 : leaves.length;

  useEffect(() => {
    document.title = getMeta(path).title;
  }, [path]);

  const turnTo = (next) => {
    const target = Math.max(0, Math.min(end, next));
    if (target === stop) return;
    setFrom(stop);
    setStop(target);
    setTurning(true);
  };
  const goTo = (slug) => turnTo(toStop(pages.findIndex((page) => page.slug === slug), narrow));

  // Keep the same page open when the layout changes.
  useEffect(() => {
    const onResize = () => {
      if (isNarrow() === narrow) return;
      const page = narrow ? stop : Math.max(0, stop * 2 - 1);
      const next = toStop(page, !narrow);
      setNarrow(!narrow);
      setFrom(next);
      setStop(next);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [narrow, stop]);

  useEffect(() => {
    const onKey = (event) => {
      if (video || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "ArrowRight" || event.key === "PageDown") turnTo(stop + 1);
      if (event.key === "ArrowLeft" || event.key === "PageUp") turnTo(stop - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Dragging sideways carries the leaf along with the pointer.
  const onPointerDown = (event) => {
    if (event.button || event.target.closest("[data-still]")) return;
    hold.current = { x: event.clientX, y: event.clientY, dragging: false, time: event.timeStamp };
  };
  const onPointerMove = (event) => {
    const start = hold.current;
    if (!start) return;
    const x = event.clientX - start.x;
    if (!start.dragging) {
      if (Math.abs(x) < 9 || Math.abs(x) < Math.abs(event.clientY - start.y)) return;
      start.dragging = true;
      start.leaf = x < 0 ? stop : stop - 1;
      book.current.setPointerCapture(event.pointerId);
    }
    if (start.leaf < 0 || start.leaf >= end) return;
    const reach = book.current.clientWidth * (narrow ? 0.9 : 1);
    const amount = x < 0 ? -x / reach : 1 - x / reach;
    start.amount = Math.max(0, Math.min(1, amount));
    setPull({ leaf: start.leaf, amount: start.amount });
  };
  const onPointerUp = (event) => {
    const start = hold.current;
    hold.current = null;
    if (!start?.dragging || start.amount === undefined) return;
    setPull(null);
    const forward = start.leaf === stop;
    const quick = event.timeStamp - start.time < 350;
    const moved = forward ? start.amount : 1 - start.amount;
    if (quick || moved > 0.28) turnTo(forward ? stop + 1 : stop - 1);
  };

  const isShown = (number) => {
    if (onServer) return true;
    const at = [stop, from, pull?.leaf, pull && pull.leaf + 1].filter((n) => n !== undefined && n !== null);
    return at.some((place) =>
      narrow ? number === place : number === place * 2 || number === place * 2 - 1
    );
  };
  const isOpen = (number) =>
    narrow ? number === stop : number === stop * 2 || number === stop * 2 - 1;

  const jump = Math.abs(stop - from);
  const closed = narrow ? 0 : stop === 0 ? -1 : stop === end ? 1 : 0;
  const face = (entry) =>
    entry && (
      <Page
        page={entry.page}
        number={entry.number}
        playing={isOpen(entry.number) && !turning && !video}
        shown={onServer || isOpen(entry.number)}
        open={setVideo}
        goTo={goTo}
      />
    );

  const pagesOpen = narrow
    ? `Page ${stop + 1}`
    : stop === 0
      ? "Cover"
      : stop === end
        ? "Back cover"
        : `Pages ${stop * 2} and ${stop * 2 + 1}`;

  return (
    <main className={narrow ? "is-narrow" : "is-spread"}>
      {lost && (
        <p className="lost" role="status">
          That page was torn out. Here is the rest of the issue.
        </p>
      )}

      <div className="table">
        <div
          className={`book${turning ? " is-turning" : ""}`}
          ref={book}
          style={{ "--closed": closed }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onDragStart={(event) => event.preventDefault()}
        >
          {leaves.map(([front, back], i) => {
            const near = isShown(front.number) || (back && isShown(back.number)) || jump > 1;
            // In a long jump the leaves follow each other over.
            const order = stop > from ? i - from : from - 1 - i;
            const moves = order >= 0 && order < jump;
            return (
              <Sheet
                key={`${narrow}-${i}`}
                index={i}
                count={leaves.length}
                turned={i < stop ? 1 : 0}
                delay={moves ? order * Math.min(0.1, 0.5 / jump) : 0}
                pull={pull?.leaf === i ? pull.amount : null}
                onSettled={() => {
                  if (moves && order === jump - 1) setTurning(false);
                }}
                front={near || onServer ? face(front) : null}
                back={near || onServer ? face(back) : null}
              />
            );
          })}
        </div>
      </div>

      <nav className="controls" aria-label="Pages">
        <button type="button" onClick={() => turnTo(toStop(2, narrow))}>
          Contents
        </button>
        <div>
          <button type="button" aria-label="Previous page" disabled={stop === 0} onClick={() => turnTo(stop - 1)}>
            <ChevronLeft size={24} />
          </button>
          <input
            type="range"
            aria-label="Flip through the pages"
            aria-valuetext={pagesOpen}
            min={0}
            max={end}
            value={stop}
            onChange={(event) => turnTo(Number(event.target.value))}
          />
          <button type="button" aria-label="Next page" disabled={stop === end} onClick={() => turnTo(stop + 1)}>
            <ChevronRight size={24} />
          </button>
        </div>
        <button type="button" onClick={() => goTo("contact")}>
          Contact
        </button>
        <span className="sr-only" aria-live="polite">
          {pagesOpen}
        </span>
      </nav>

      {video && <Player video={video} close={() => setVideo(null)} />}
    </main>
  );
}

export default App;
