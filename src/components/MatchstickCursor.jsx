import { useEffect, useRef, useState } from "react";
import { useTheme } from "./theme-provider";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const INTERACTIVE =
  'a, button, [role="button"], input, textarea, select, label, summary';

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = (event) => setMatches(event.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

/*
 * In dark mode, replaces the mouse pointer with a burning matchstick whose
 * flame casts a warm, flickering light on the page around it. The hotspot
 * (where clicks land) is the match head, right under the flame.
 */
export default function MatchstickCursor() {
  const { theme } = useTheme();
  const finePointer = useMediaQuery(FINE_POINTER);
  const enabled = theme === "dark" && finePointer;
  return enabled ? <Matchstick /> : null;
}

function Matchstick() {
  const rootRef = useRef(null);
  const matchRef = useRef(null);
  const flameRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("matchstick-cursor");

    const reduceMotion = window.matchMedia(REDUCED_MOTION).matches;
    const target = { x: -100, y: -100 };
    const match = { x: -100, y: -100 };
    const glow = { x: -100, y: -100 };
    let lean = 0;
    let visible = false;
    let frame = 0;

    const setVisible = (value) => {
      visible = value;
      rootRef.current?.classList.toggle("is-visible", value);
    };

    const onMove = (event) => {
      target.x = event.clientX;
      target.y = event.clientY;
      if (!visible) {
        // Jump straight to the pointer the first time so nothing slides in.
        match.x = glow.x = target.x;
        match.y = glow.y = target.y;
        setVisible(true);
      }
      const hovering = event.target instanceof Element && event.target.closest(INTERACTIVE);
      rootRef.current?.classList.toggle("is-hovering", Boolean(hovering));
    };

    const onLeave = () => setVisible(false);
    const onDown = () => rootRef.current?.classList.add("is-pressed");
    const onUp = () => rootRef.current?.classList.remove("is-pressed");

    const tick = () => {
      const prevX = match.x;
      // The match follows the pointer exactly; the light trails a little.
      match.x = target.x;
      match.y = target.y;
      const ease = reduceMotion ? 1 : 0.2;
      glow.x += (target.x - glow.x) * ease;
      glow.y += (target.y - glow.y) * ease;

      // Flames trail behind movement: lean against the horizontal velocity.
      const velocity = match.x - prevX;
      const goal = reduceMotion ? 0 : Math.max(-28, Math.min(28, -velocity * 1.6));
      lean += (goal - lean) * 0.18;

      if (matchRef.current) {
        matchRef.current.style.transform = `translate3d(${match.x}px, ${match.y}px, 0)`;
      }
      if (flameRef.current) {
        flameRef.current.style.transform = `skewX(${lean.toFixed(2)}deg)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glow.x}px, ${glow.y}px, 0)`;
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
      html.classList.remove("matchstick-cursor");
    };
  }, []);

  return (
    <div ref={rootRef} className="matchstick" aria-hidden="true">
      <div ref={glowRef} className="matchstick-glow-anchor">
        <div className="matchstick-glow" />
      </div>

      <div ref={matchRef} className="matchstick-anchor">
        {/* The stick tilts like a pointer; the flame always burns upward. */}
        <svg className="matchstick-stick" width="10" height="58" viewBox="0 0 10 58">
          <defs>
            <linearGradient id="match-wood" x1="0" x2="1">
              <stop offset="0" stopColor="#c8975a" />
              <stop offset="0.45" stopColor="#f0d09a" />
              <stop offset="1" stopColor="#b9874c" />
            </linearGradient>
            <linearGradient id="match-char" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1a0d07" />
              <stop offset="1" stopColor="#1a0d07" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="match-head" cx="0.4" cy="0.35" r="0.7">
              <stop offset="0" stopColor="#ffb347" />
              <stop offset="0.35" stopColor="#b8321c" />
              <stop offset="1" stopColor="#3a0d06" />
            </radialGradient>
          </defs>
          <rect x="3" y="7" width="4" height="50" rx="1" fill="url(#match-wood)" />
          <rect x="3" y="7" width="4" height="14" fill="url(#match-char)" />
          <ellipse cx="5" cy="6.5" rx="4.4" ry="6.2" fill="url(#match-head)" />
        </svg>

        <div ref={flameRef} className="matchstick-flame-lean">
          <svg className="matchstick-flame" width="18" height="30" viewBox="0 0 20 32">
            <defs>
              <radialGradient id="flame-outer" cx="0.5" cy="0.75" r="0.75">
                <stop offset="0" stopColor="#ffd56a" />
                <stop offset="0.55" stopColor="#ff8a1f" />
                <stop offset="1" stopColor="#e2470f" stopOpacity="0.85" />
              </radialGradient>
              <radialGradient id="flame-inner" cx="0.5" cy="0.8" r="0.7">
                <stop offset="0" stopColor="#fffbe8" />
                <stop offset="0.6" stopColor="#ffe48a" />
                <stop offset="1" stopColor="#ffc23d" />
              </radialGradient>
            </defs>
            <path
              d="M10 0C13 8 19 13.5 19 21a9 9 0 0 1-18 0C1 13.5 7 8 10 0Z"
              fill="url(#flame-outer)"
            />
            <path
              d="M10 9c2 5 5 8 5 13a5 5 0 0 1-10 0c0-5 3-8 5-13Z"
              fill="url(#flame-inner)"
            />
            <ellipse cx="10" cy="27.5" rx="3.2" ry="2.2" fill="#7fb2ff" opacity="0.55" />
          </svg>
        </div>
      </div>
    </div>
  );
}
