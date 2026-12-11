"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { LogoMark } from "@/components/ui/LogoMark";
import { Fireworks, burstTimes } from "@/components/sections/Fireworks";
import { startLaunchMusic, type Music } from "@/lib/launch-music";
import { launch } from "@/lib/content";

// The show starts on the "Launch Website" button: memories first, then the celebration.
const SCENE_MS = 2700; // each memory
const CELEBRATE_AT = SCENE_MS * launch.memories.length;
const TOTAL_MS = CELEBRATE_AT + 8800;
const FADE_MS = 800; // matches launch-out in globals.css

// Shown only when the site is opened (or refreshed) on the home page, so a refresh
// replays it at the event. Never when someone reaches Home from inside the site.
let played = false;

function openedOnHome() {
  if (typeof window === "undefined") return true; // server render of the home page
  // The address the document was first loaded with; in-site navigation does not change it.
  const [load] = performance.getEntriesByType("navigation");
  return !load || new URL(load.name).pathname === "/";
}

const RUNS_KEY = `btr-launch-runs-${launch.day}`;

// Runs while the page is still loading, so the home page never flashes first. It marks
// <html data-launch="on"> when this visit should see the launch (see globals.css).
const gate = `(function (c) {
  try {
    var q = new URLSearchParams(location.search).get("launch");
    var runs = 0;
    try {
      if (q === "reset") localStorage.removeItem(c.key);
      runs = Number(localStorage.getItem(c.key)) || 0;
    } catch (e) {}
    var today = new Intl.DateTimeFormat("en-CA", { timeZone: c.zone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    if (q === "preview" || (today === c.day && runs < c.max)) document.documentElement.dataset.launch = "on";
  } catch (e) {}
})(${JSON.stringify({ key: RUNS_KEY, day: launch.day, zone: launch.timeZone, max: launch.maxRuns })})`;

function countRun() {
  if (new URLSearchParams(location.search).get("launch") === "preview") return;
  try {
    localStorage.setItem(RUNS_KEY, String((Number(localStorage.getItem(RUNS_KEY)) || 0) + 1));
  } catch {
    // storage blocked: the launch still runs, it just is not counted
  }
}

function Memories() {
  return (
    <>
      {launch.memories.map((m, i) => {
        const delay = { animationDelay: `${i * SCENE_MS}ms` };
        return (
          <div key={m.image} className="launch-scene absolute inset-0 grid place-items-center px-5" style={delay}>
            <Image
              src={m.image}
              alt=""
              fill
              sizes="100vw"
              priority={i === 0}
              loading={i === 0 ? undefined : "eager"}
              className="launch-photo -z-10 object-cover sepia-[0.3]"
              style={delay}
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-radial from-maroon-900/45 to-maroon-900/90" />
            <p className="m-0 max-w-[900px] text-[clamp(28px,5vw,58px)] font-black leading-[1.2] text-white text-shadow-photo">{m.line}</p>
          </div>
        );
      })}
    </>
  );
}

// Where each keepsake card sits and how it tilts (phones use the corners).
const spots = [
  { className: "left-[3%] top-[4%] sm:top-[12%]", tilt: -9 },
  { className: "right-[3%] top-[7%] sm:top-[15%]", tilt: 8 },
  { className: "bottom-[11%] left-[6%] max-sm:[@media(max-height:760px)]:hidden sm:bottom-[10%] sm:left-[7%]", tilt: 6 },
  { className: "bottom-[13%] right-[6%] max-sm:[@media(max-height:760px)]:hidden sm:bottom-[9%] sm:right-[7%]", tilt: -7 },
];

// Soft golden lights drifting upwards: [left %, size px, delay s, duration s]
const lights = [
  [4, 7, 0, 7], [11, 4, 1.2, 8], [18, 9, 2.5, 6.5], [27, 5, 0.6, 7.5], [34, 3, 3, 6], [42, 6, 1.8, 8], [50, 4, 0.3, 7],
  [58, 8, 2.2, 6.5], [66, 3, 0.9, 8], [73, 6, 3.3, 6], [81, 4, 1.5, 7], [88, 9, 0.2, 7.5], [95, 5, 2.8, 6.5],
];

function Celebration() {
  return (
    <div className="absolute inset-0 grid place-items-center overflow-hidden px-5">
      <Fireworks className="pointer-events-none absolute inset-0 size-full" />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {lights.map(([left, size, delay, duration]) => (
          <span
            key={left}
            className="launch-light"
            style={{ left: `${left}%`, width: size, height: size, animationDelay: `${delay}s`, animationDuration: `${duration}s` }}
          />
        ))}
        {launch.keepsakes.map((k, i) => (
          <figure
            key={k.image}
            className={`launch-keepsake absolute m-0 w-[clamp(104px,13vw,210px)] rounded-[3px] bg-surface-50 p-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.55)] sm:p-2.5 ${spots[i % spots.length].className}`}
            style={{ "--tilt": `${spots[i % spots.length].tilt}deg`, animationDelay: `${0.4 + i * 0.5}s` } as CSSProperties}
          >
            <span className="relative block aspect-[4/3]">
              <Image src={k.image} alt="" fill sizes="220px" loading="eager" className="object-cover sepia-[0.35]" />
            </span>
            <figcaption className="pt-1.5 text-[10px] font-bold italic text-maroon-800 sm:pt-2 sm:text-[13px]">{k.caption}</figcaption>
          </figure>
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <div className="launch-pop rounded-full shadow-[0_0_60px_12px_rgba(244,201,93,0.28)]">
          <LogoMark className="!size-24 sm:!size-36" />
        </div>
        <p className="launch-word mt-7 mb-0 text-[10px] font-bold uppercase tracking-[0.24em] text-gold-500 text-shadow-photo [animation-delay:0.3s] sm:text-[13px]">
          {launch.eyebrow}
        </p>
        <p className="launch-word mt-5 mb-0 text-[18px] uppercase tracking-[0.42em] text-shadow-photo [animation-delay:0.6s] sm:text-[26px]">
          {launch.greeting}
        </p>
        <p className="launch-word mt-1 mb-0 [animation-delay:1s]">
          <span className="launch-title text-[clamp(38px,8.4vw,108px)] font-black uppercase leading-[1.1] tracking-[-0.01em]">
            {launch.title}
          </span>
        </p>
        <p className="launch-word mt-4 mb-0 max-w-[320px] text-[12px] font-bold uppercase tracking-[0.2em] text-on-maroon-muted text-shadow-photo [animation-delay:1.7s] sm:max-w-none sm:text-[16px]">
          {launch.tagline}
        </p>
        <div className="launch-pop mt-8 [animation-delay:2.4s]">
          <p className="m-0 rounded-full bg-linear-to-r from-gold-600 via-gold-100 to-gold-600 px-7 py-3 text-[13px] font-black uppercase tracking-[0.2em] text-maroon-900 shadow-[0_0_40px_6px_rgba(244,201,93,0.4)] sm:px-10 sm:py-4 sm:text-[18px]">
            {launch.badge}
          </p>
          <p className="m-0 mt-4 text-[13px] font-bold tracking-[0.14em] text-white text-shadow-photo sm:text-[17px]">{launch.date}</p>
        </div>
      </div>
    </div>
  );
}

/** Waits for the launch to be pressed. The press also lets the browser play the music. */
function StartScreen({ onLaunch }: { onLaunch: () => void }) {
  const button = useRef<HTMLButtonElement>(null);
  // Focused so that Enter or Space launches too.
  useEffect(() => button.current?.focus(), []);

  return (
    <div className="absolute inset-0 overflow-y-auto">
      {/* Fetch the photos now, so none is missing once the show starts. */}
      <div className="hidden">
        {launch.memories.map((m) => (
          <Image key={m.image} src={m.image} alt="" fill sizes="100vw" loading="eager" />
        ))}
      </div>
      <div className="flex min-h-full flex-col items-center justify-center px-5 py-10">
        <LogoMark className="!size-28 shadow-[0_0_60px_12px_rgba(244,201,93,0.28)] sm:!size-36" />
        <p className="mt-8 mb-0 text-[10px] font-bold uppercase tracking-[0.24em] text-gold-500 sm:text-[13px]">{launch.eyebrow}</p>
        <h1 className="mt-3 mb-0 text-[clamp(36px,7vw,88px)] font-black uppercase leading-[1.1] tracking-[-0.01em] text-white">
          {launch.title}
        </h1>
        <p className="mt-3 mb-0 max-w-[320px] text-[12px] font-bold uppercase tracking-[0.2em] text-on-maroon-muted sm:max-w-none sm:text-[16px]">
          {launch.tagline}
        </p>
        <button
          ref={button}
          type="button"
          onClick={onLaunch}
          className="mt-10 min-h-14 cursor-pointer rounded-full border-0 bg-linear-to-r from-gold-600 via-gold-100 to-gold-600 px-10 text-[16px] font-black uppercase tracking-[0.2em] text-maroon-900 shadow-[0_0_40px_6px_rgba(244,201,93,0.4)] transition-transform hover:scale-105 sm:px-14 sm:py-5 sm:text-[20px]"
        >
          Launch Website
        </button>
        <p className="mt-6 mb-0 text-[13px] font-bold tracking-[0.14em] text-white sm:text-[17px]">{launch.date}</p>
      </div>
    </div>
  );
}

const quietButton =
  "min-h-11 cursor-pointer rounded-md border-[1.5px] border-white/40 bg-maroon-900/60 px-5 text-[12px] font-bold uppercase tracking-[0.12em] text-white hover:border-gold-500 hover:text-gold-500";

export function LaunchIntro() {
  const [show, setShow] = useState(() => launch.enabled && !played && openedOnHome());
  const [started, setStarted] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [sound, setSound] = useState<"blocked" | "on" | "off">("blocked");
  const begun = useRef(0); // when "Launch Website" was pressed
  const music = useRef<Music | null>(null);

  // Hold the page still while the overlay is up.
  useEffect(() => {
    if (!show) return;
    // Not the day, runs used up, or "Reduce motion" is on: CSS hides the overlay, so let go.
    if (document.documentElement.dataset.launch !== "on" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShow(false);
      return;
    }
    played = true;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      music.current?.stop();
      music.current = null;
    };
  }, [show]);

  useEffect(() => {
    if (!show || !started) return;
    const elapsed = performance.now() - begun.current;
    const celebrate = setTimeout(() => setCelebrating(true), Math.max(0, CELEBRATE_AT - elapsed));
    const end = setTimeout(() => setShow(false), Math.max(0, TOTAL_MS - elapsed));
    return () => {
      clearTimeout(celebrate);
      clearTimeout(end);
    };
  }, [show, started]);

  // Must be called from a click, or the browser will not let the music play.
  function play() {
    music.current?.stop();
    try {
      const next = startLaunchMusic({
        file: launch.music,
        celebrateAt: CELEBRATE_AT,
        total: TOTAL_MS,
        bursts: burstTimes,
        offset: performance.now() - begun.current,
      });
      music.current = next;
      void next.allowed.then((ok) => {
        if (music.current === next) setSound(ok ? "on" : "blocked");
      });
    } catch {
      music.current = null; // no audio support: the show still runs
    }
  }

  function start() {
    countRun();
    begun.current = performance.now();
    play();
    setStarted(true);
  }

  if (!show) return null;

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: gate }} />
      <div
        className={`launch on-dark fixed inset-0 z-[60] overflow-hidden text-center text-white ${started ? "launch-running" : ""}`}
        // The fade-out is timed from the press of the button.
        style={started ? { animationDelay: `${TOTAL_MS - FADE_MS}ms` } : undefined}
      >
        {!started ? (
          <StartScreen onLaunch={start} />
        ) : (
          <>
            {celebrating ? (
              <Celebration />
            ) : (
              <>
                <Memories />
                {/* Says it is a launch from the first moment. */}
                <p className="launch-pop absolute inset-x-0 top-7 m-0 mx-auto w-fit rounded-full border border-gold-500 bg-maroon-900/70 px-5 py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-gold-500 sm:top-10 sm:text-[13px]">
                  {launch.badge}
                </p>
              </>
            )}

            <div aria-hidden="true" className="absolute bottom-0 left-0 z-10 h-1 w-full bg-white/10">
              <div
                className="launch-bar h-full bg-linear-to-r from-gold-600 to-gold-100"
                style={{ animationDuration: `${TOTAL_MS - FADE_MS}ms` }}
              />
            </div>

            <div className="absolute right-4 bottom-4 z-10 flex gap-2">
              <button
                type="button"
                aria-label={sound === "on" ? "Turn music off" : "Turn music on"}
                onClick={() => {
                  if (sound === "blocked") return play();
                  music.current?.setMuted(sound === "on");
                  setSound(sound === "on" ? "off" : "on");
                }}
                // Pulses if the browser is still holding the music back.
                className={`${quietButton} grid w-11 place-items-center !px-0 ${sound === "blocked" ? "animate-pulse !border-gold-500 !text-gold-500" : ""}`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 18V6l11-2v12" />
                  <circle cx="6" cy="18" r="3" />
                  <circle cx="17" cy="16" r="3" />
                  {sound !== "on" && <path d="M3 3l18 18" />}
                </svg>
              </button>
              <button type="button" onClick={() => setShow(false)} className={quietButton}>
                Skip
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
