import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { FINE_POINTER, INTERACTIVE } from "./MatchstickCursor";
import { useTheme } from "./theme-provider";
import { Button } from "./ui/button";

function SpiderIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v5" />
        <path d="M9.5 10 5 7.5 3 4M14.5 10 19 7.5 21 4" />
        <path d="M9 12.5H4.5L2 11M15 12.5h4.5L22 11" />
        <path d="M9.5 15 6 17l-1.5 4M14.5 15 18 17l1.5 4" />
        <path d="M10 17.5 8.5 22M14 17.5l1.5 4.5" />
      </g>
      <ellipse cx="12" cy="9.2" rx="2.3" ry="2.2" fill="currentColor" />
      <ellipse cx="12" cy="14.6" rx="3.2" ry="3.9" fill="currentColor" />
    </svg>
  );
}

/* Navbar button: turns the spider theme on, or back to dark mode. */
export function SpiderToggle() {
  const { theme, setTheme } = useTheme();
  const isSpider = theme === "spider";
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(isSpider ? "dark" : "spider")}
      aria-label={isSpider ? "Turn off spider theme" : "Turn on spider theme"}
      aria-pressed={isSpider}
      title={isSpider ? "Leave spider theme" : "Spider theme"}
      className={isSpider ? "text-primary hover:text-primary" : undefined}
    >
      <SpiderIcon />
    </Button>
  );
}

/* A web anchored in a corner: spokes fanning out over 90° and sagging threads between them. */
function cornerWebPath(size, spokes = 7, rings = 8) {
  const angles = Array.from({ length: spokes }, (_, i) => (i / (spokes - 1)) * (Math.PI / 2));
  const point = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
  let d = "";
  for (const a of angles) {
    const [x, y] = point(size, a);
    d += `M0 0L${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  for (let ring = 1; ring <= rings; ring++) {
    const r = (size * ring) / (rings + 0.5);
    for (let i = 0; i < angles.length - 1; i++) {
      const [x1, y1] = point(r, angles[i]);
      const [x2, y2] = point(r, angles[i + 1]);
      // Pull the midpoint toward the centre so each thread sags.
      const mid = (angles[i] + angles[i + 1]) / 2;
      const [cx, cy] = point(r * 0.86, mid);
      d += `M${x1.toFixed(1)} ${y1.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    }
  }
  return d;
}

const CORNER_WEB = cornerWebPath(340);

function CornerWeb({ className }) {
  return (
    <svg className={className} width="340" height="340" viewBox="0 0 340 340" aria-hidden="true">
      <path d={CORNER_WEB} fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

/* A round web, used for the splat left where you click. */
function splatPath(r) {
  const spokes = 10;
  let d = "";
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * Math.PI * 2;
    // Uneven spoke lengths make it look thrown rather than woven.
    const len = r * (0.75 + ((i * 37) % 10) / 40);
    d += `M0 0L${(len * Math.cos(a)).toFixed(1)} ${(len * Math.sin(a)).toFixed(1)}`;
  }
  for (const k of [0.3, 0.55, 0.8]) {
    for (let i = 0; i < spokes; i++) {
      const a1 = (i / spokes) * Math.PI * 2;
      const a2 = ((i + 1) / spokes) * Math.PI * 2;
      const rr = r * k;
      const mid = (a1 + a2) / 2;
      d += `M${(rr * Math.cos(a1)).toFixed(1)} ${(rr * Math.sin(a1)).toFixed(1)}`;
      d += `Q${(rr * 0.8 * Math.cos(mid)).toFixed(1)} ${(rr * 0.8 * Math.sin(mid)).toFixed(1)} `;
      d += `${(rr * Math.cos(a2)).toFixed(1)} ${(rr * Math.sin(a2)).toFixed(1)}`;
    }
  }
  return d;
}

const SPLAT = splatPath(46);

function WebSplats() {
  const [splats, setSplats] = useState([]);
  const nextId = useRef(0);

  useEffect(() => {
    const onClick = (event) => {
      const id = nextId.current++;
      const rotate = Math.round(Math.random() * 36);
      setSplats((list) => [...list.slice(-5), { id, x: event.clientX, y: event.clientY, rotate }]);
      window.setTimeout(() => setSplats((list) => list.filter((s) => s.id !== id)), 1400);
    };
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);

  return splats.map(({ id, x, y, rotate }) => (
    <svg
      key={id}
      className="spider-splat"
      style={{ left: x, top: y, "--splat-rotate": `${rotate}deg` }}
      width="100"
      height="100"
      viewBox="-50 -50 100 100"
      aria-hidden="true"
    >
      <path d={SPLAT} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ));
}

/* A spider that hangs on a thread from the top of the screen and drops as you scroll. */
function DanglingSpider() {
  const threadRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      const length = 70 + progress * window.innerHeight * 0.45;
      threadRef.current?.style.setProperty("--thread", `${length}px`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={threadRef} className="spider-dangle" aria-hidden="true">
      <div className="spider-dangle-thread" />
      <SpiderIcon className="spider-dangle-body" />
    </div>
  );
}

/*
 * The spider-theme mouse pointer: a little red spider that crawls after the
 * mouse, turns to face where it is going and walks its legs while moving.
 * Clicks land on the tip of its head.
 */
function SpiderCursor() {
  const rootRef = useRef(null);
  const bodyRef = useRef(null);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("spider-cursor");

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pos = { x: -100, y: -100 };
    let last = { x: -100, y: -100 };
    let angle = 0;
    let goal = 0;
    let stillFrames = 0;
    let frame = 0;

    const root = () => rootRef.current;

    const onMove = (event) => {
      pos.x = event.clientX;
      pos.y = event.clientY;
      if (!root()?.classList.contains("is-visible")) {
        last = { ...pos };
        root()?.classList.add("is-visible");
      }
      const hovering = event.target instanceof Element && event.target.closest(INTERACTIVE);
      root()?.classList.toggle("is-hovering", Boolean(hovering));
    };
    const onLeave = () => root()?.classList.remove("is-visible");
    const onDown = () => root()?.classList.add("is-pressed");
    const onUp = () => root()?.classList.remove("is-pressed");

    const tick = () => {
      const dx = pos.x - last.x;
      const dy = pos.y - last.y;
      last = { ...pos };
      const moving = Math.hypot(dx, dy) > 0.6;

      if (moving) {
        stillFrames = 0;
        // The drawing points up, so add 90° to the direction of travel.
        goal = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
      } else {
        stillFrames++;
      }
      // Turn the short way round, a little each frame.
      const diff = ((goal - angle + 540) % 360) - 180;
      angle += reduceMotion ? diff : diff * 0.2;

      root()?.classList.toggle("is-moving", !reduceMotion && stillFrames < 6);
      if (rootRef.current) {
        rootRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }
      if (bodyRef.current) {
        bodyRef.current.style.transform = `rotate(${angle.toFixed(1)}deg)`;
      }
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    html.addEventListener("mouseleave", onLeave);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      html.removeEventListener("mouseleave", onLeave);
      html.classList.remove("spider-cursor");
    };
  }, []);

  return (
    <div ref={rootRef} className="spider-cursor-anchor" aria-hidden="true">
      <div className="spider-cursor-target" />
      <div ref={bodyRef} className="spider-cursor-turn">
        <svg className="spider-cursor-svg" width="26" height="30" viewBox="0 0 26 30">
          <g stroke="#3d7dff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none">
            {/* Two alternating sets of legs, so it walks like a spider. */}
            <g className="spider-legs-a">
              <path d="M11 9 7 5 5 1" />
              <path d="M15 13h5l4-2" />
              <path d="M11 16 6 19l-2 4" />
              <path d="M15 19l3 4 1 5" />
            </g>
            <g className="spider-legs-b">
              <path d="M15 9l4-4 2-4" />
              <path d="M11 13H6l-4-2" />
              <path d="M15 16l5 3 2 4" />
              <path d="M11 19l-3 4-1 5" />
            </g>
          </g>
          <ellipse cx="13" cy="8" rx="3.4" ry="3.6" fill="#e01b2b" stroke="#1a0508" strokeWidth="1" />
          <ellipse cx="13" cy="17" rx="5" ry="6.4" fill="#e01b2b" stroke="#1a0508" strokeWidth="1" />
          {/* A small web pattern on the back and two white eyes. */}
          <path
            d="M13 11v12M8.6 14.5 17.4 19.5M17.4 14.5 8.6 19.5M10 14.5q3 1.5 6 0M9.5 19q3.5 1.6 7 0"
            stroke="#1a0508"
            strokeWidth="0.6"
            fill="none"
          />
          <ellipse cx="11.6" cy="7.2" rx="1" ry="1.3" fill="#fff" />
          <ellipse cx="14.4" cy="7.2" rx="1" ry="1.3" fill="#fff" />
        </svg>
      </div>
    </div>
  );
}

/* Everything the spider theme adds on top of the colours in index.css. */
export function SpiderEffects() {
  const { theme } = useTheme();
  const finePointer = useMediaQuery(FINE_POINTER);
  if (theme !== "spider") return null;
  return (
    <>
      <div className="spider-backdrop" aria-hidden="true">
        <CornerWeb className="spider-web spider-web-tl" />
        <CornerWeb className="spider-web spider-web-br" />
      </div>
      <DanglingSpider />
      <WebSplats />
      {finePointer && <SpiderCursor />}
    </>
  );
}
