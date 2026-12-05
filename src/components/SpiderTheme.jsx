import { useEffect, useRef, useState } from "react";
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

/* Everything the spider theme adds on top of the colours in index.css. */
export function SpiderEffects() {
  const { theme } = useTheme();
  if (theme !== "spider") return null;
  return (
    <>
      <div className="spider-backdrop" aria-hidden="true">
        <CornerWeb className="spider-web spider-web-tl" />
        <CornerWeb className="spider-web spider-web-br" />
      </div>
      <DanglingSpider />
      <WebSplats />
    </>
  );
}
