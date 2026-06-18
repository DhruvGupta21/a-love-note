import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Download, Heart, Music2, Pause, Play } from "lucide-react";

// ============================================================
// Darkhaast Wrapped — premium single-file prototype
// Edit the placeholders directly in this file.
// ============================================================

const HER_NAME = "Bhartiiiee";
const YOUR_NAME = "Dhruv";
const MUSIC_URL = "https://open.spotify.com/track/1awtp7rf6ajhGY9BgzCHeZ?si=7668ab8da7564686";
// const MUSIC_LABEL = "soft melody · placeholder";
const REUNION_LINE = "REUNION";
const FINAL_LINE = "If there are a million universes, there's a million versions of me falling for you.";
const DISTANCE_KM = "262";
const COMPATIBILITY_SCORE = "100%";

const KISS_DATE = new Date("2026-03-18T00:00:00");
const LEAVE_DATE = new Date("2026-05-16T00:00:00");
const daysSince = (date) => Math.max(0, Math.floor((Date.now() - date.getTime()) / 86400000));

const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

const slideDuration = (card) => card.duration ?? 6;

const acts = {
  1: { bg1: "#08090D", bg2: "#141423", a: "#EEF2FF", b: "#8B8DFF", muted: "rgba(238,242,255,0.72)", accent: "#7C6CFF" },
  2: { bg1: "#19103A", bg2: "#2E185F", a: "#FFD56D", b: "#FF8D73", muted: "rgba(255,213,109,0.78)", accent: "#FF8A3D" },
  3: { bg1: "#1A1026", bg2: "#351B4F", a: "#F2B7CA", b: "#D1ABFF", muted: "rgba(242,183,202,0.78)", accent: "#FF5C8A" },
  4: { bg1: "#071521", bg2: "#10324E", a: "#88C7FF", b: "#7DE0CC", muted: "rgba(136,199,255,0.78)", accent: "#39E0C4" },
  5: { bg1: "#12090E", bg2: "#2A1520", a: "#F9E7D7", b: "#F2A9C6", muted: "rgba(249,231,215,0.74)", accent: "#F59AC0" },
};

const cards = [
  { id: 1, act: 1, type: "title", duration: 6, eyebrow: "PRESENTING", big: `${HER_NAME}'s\nWRAPPED`, small: "A RELATIONSHIP IN DATA.\nSORT OF." },
  { id: 2, act: 1, type: "algorithm", duration: 5, big: "01", serif: "This year, you were someone's\nmost played.", small: "By a margin of 100%." },
  { id: 3, act: 1, type: "detected", duration: 5, label: "FIRST DETECTED IN THE ALGORITHM", big: "2022", serif: "It took a while to understand\nwhat that meant." },
  { id: 4, act: 1, type: "genre", duration: 6, label: "YOUR GENRE", lines: ["Certified Chulbuli", "Sunshine Pop", "Core-Baddie", "Lovergirl: Deluxe Edition"], foot: "Unclassifiable. Saved anyway." },

  { id: 5, act: 2, type: "timeline", duration: 6, label: "OUR STORY, IN YEARS", rows: [["2022–2023", "A Familiar Stranger."], ["2023–2024", "Occasional Encounters."], ["2024–2025", "Waiting. Hoping."], ["2026", "The Leap of Faith."]] },
  { id: 6, act: 2, type: "slowburn", duration: 7, big: "4 years", serif: "Some songs take time to understand.\nYou hear them wrong at first.\nYou don't notice what makes them special.\n\nThen one day,\nyou can't imagine\nyour playlist without them.", foot: "That was you." },
  { id: 7, act: 2, type: "fated", duration: 5, devanagari: "ज़िन्दगी लायी हमें यहाँ...", translit: '"Life brought us here."', serif: "There must have been\na good intention behind that.", foot: "We just needed time to figure it out." },
  { id: 8, act: 2, type: "memory", duration: 6, label: "TOP MEMORY — AUTOSAVED", memory: "The infamous scooty ride. There was enough space between us for an entire love story to happen.", saved: "2023", foot: "Saved before we knew we were saving things." },
  { id: 9, act: 2, type: "memory", duration: 6, label: "ALSO SAVED", memory: "The last campus Diwali. The moment I saw her, I started waving like I'd been waiting for her all evening.", saved: "2025", foot: "The algorithm was paying attention, even then." },
  { id: 10, act: 2, type: "shift", duration: 5, serif: "Something\nshifted.\n\n\nWe both know when.\nWe both know why." },

  { id: 11, act: 3, type: "date", duration: 5, big: "18.03.2026", serif: "First kiss.\nFirst day.", foot: "The moment the playlist finally made sense." },
  { id: 12, act: 3, type: "dayssince", duration: 5, label: "DAYS SINCE 18.03.2026", big: "[ANIMATED_DAYS]", serif: "Since the algorithm\nfinally got it right." },
  {
    id: 13, act: 3, type: "conversation", duration: 7, label: "MOST REPLAYED MEMORY", serif: "It was a windy night. The clouds were gathering. The rain felt close.\n\nThen she looked into the camera and said, \"If we're made for each other, God will give us a sign.\" The sky answered before I could.", left: "2026", right: "Still in heavy rotation."
  },
  { id: 14, act: 3, type: "untranslatables", duration: 6, label: "FAVORITE REPLAYS", lines: ["Campus walks that lasted longer than planned.", "That Electrical Department Staircase.", "A prom night that felt straight out of a movie.", "The airport cab hug that lasted a little too short."], foot: "These don't appear on any other playlist." },
  { id: 15, act: 3, type: "voicenotes", duration: 6, label: "OUR MESSAGE HISTORY", stats: [["Voice notes sent", "70+"], ["\"I Love You\" Count", "267+"], ["\"Good Morning/Night\" Count", "200+"]], serif: "The ones sent after midnight:\nirreplaceable." },
  { id: 16, act: 3, type: "artist", duration: 6, label: "Dhruv's TOP ARTIST THIS YEAR", name: HER_NAME, stats: [["Streams", "every day"], ["Genre", "Mood Lifter"], ["Mood", "everything"], ["Skip rate", "0%"]] },
  { id: 17, act: 3, type: "compatibility", duration: 6, label: "COMPATIBILITY SCORE", big: COMPATIBILITY_SCORE, serif: "Statistically improbable.\nEmotionally inevitable.", foot: "This is what a match made in heaven looks like." },
  { id: 18, act: 3, type: "duet", duration: 6, label: "TODAY'S DUET", names: [YOUR_NAME, HER_NAME], serif: "Two solo artists,\nsomehow always\non the same track.", foot: "Harmonizing Started in 2026, with no skips." },

  { id: 19, act: 4, type: "transition", duration: 6, lines: ["16 May 2026.", "You left.", "The playlist didn't stop."] },
  { id: 20, act: 4, type: "distance", duration: 5, label: "CURRENT DISTANCE", big: `${DISTANCE_KM} km`, serif: "How to make this distance disappear:\na voice note at 2am." },
  { id: 21, act: 4, type: "voicenotes", duration: 6, label: "ACTIVITY SINCE 16 MAY", stats: [["Memes Sent", "Infinite"], ["Flirting Increased By", "200%"], ["Goodnights missed", "0"]], serif: "Turns out distance\nwas just a unit\nthe algorithm\nnever believed in." },
  { id: 22, act: 4, type: "rotation", duration: 6, label: "STILL IN ROTATION AFTER 16 MAY", lines: ["How \"one more minute\" turned into hours together.", "Our favorite language: pure, unfiltered cringe.", "Countless nights we chose each other over sleep.", "My favorite part of the day: Your Notifications.", "No matter how far, you're only a text away."], foot: "LAST UPDATED: TODAY" },
  { id: 23, act: 4, type: "presence", duration: 6, label: "PRESENCE DETECTED", serif: "Online in my head:", big: "[ANIMATED_DAYS_SINCE_LEAVE]", foot: "Uninterrupted.\nNo signal drop." },
  { id: 24, act: 4, type: "comingsoon", duration: 7, label: "COMING SOON", serif: REUNION_LINE, stats: [["Location", "The 28th Convocation"], ["Status", "most anticipated"], ["Release", "12th July"]], foot: "LOADING ▌" },

  { id: 25, act: 5, type: "song", duration: 6, serif: "It was your song first.", big: "Darkhaast", small: "Arijit Singh · Sunidhi Chauhan · Mithoon", foot: "You played it for me once.\nSomewhere along the way, it became \"ours\"" },
  { id: 26, act: 5, type: "meaning", duration: 6, devanagari: "दरख़ास्त", translit: "darkhaast  /dər-ˈxāst/", serif: "( n. )  A request.\n        An appeal.\n        A heartfelt plea.", final: "That's what this whole thing has been, a plea to feel you closer, even from afar." },
  { id: 27, act: 5, type: "final", duration: 7, serif: FINAL_LINE, signature: `I love you Miss Bhartiieee`, button: "Darkhaast  ·  Play", foot: `Yours and yours always`, subtitle: "A love note in wrapped form." },
  { id: 28, act: 5, type: "screenshot", duration: 8, label: `${HER_NAME}'s Wrapped`, lines: ["Three months of us", "Days since 18.03.2026: [ANIMATED_DAYS]", "Distance: [DISTANCE_KM] km", "Signal: uninterrupted.", "A darkhaast.", "18 June 2026 · our 3-month anniversary"] },
];

const BLOB_PATH =
  "M44.7,-76.4C58.8,-69.2,71.8,-58.4,79.6,-44.5C87.4,-30.6,90,-13.6,87.7,2.3C85.4,18.2,78.2,33,68.5,45.6C58.8,58.2,46.6,68.6,32.6,74.5C18.6,80.4,2.8,81.8,-12.9,79.4C-28.6,77,-44.2,70.8,-56.8,60.6C-69.4,50.4,-79,36.2,-83.4,20.4C-87.8,4.6,-87,-12.8,-80.7,-27.7C-74.4,-42.6,-62.6,-55,-48.8,-62.5C-35,-70,-17.5,-72.6,-0.6,-71.7C16.3,-70.8,32.6,-66.4,44.7,-76.4Z";

const BLOB_LAYOUT = {
  1: { top: "-22%", right: "-25%", size: 420 },
  2: { bottom: "-30%", left: "-22%", size: 500 },
  3: { top: "-25%", left: "-28%", size: 420 },
  4: { bottom: "-28%", right: "-22%", size: 520 },
  5: { bottom: "-35%", left: "10%", size: 560 },
};

// ------------------------------------------------------------
// Small canvas helpers used by the "save as image" feature on
// the final screenshot card. No external libraries required.
// ------------------------------------------------------------
function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapCanvasText(ctx, text, cx, startY, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let y = startY;
  ctx.textAlign = "center";
  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + " ";
    if (ctx.measureText(testLine).width > maxWidth && n > 0) {
      ctx.fillText(line.trim(), cx, y);
      line = words[n] + " ";
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), cx, y);
  return y;
}

function useAnimatedCount(target, duration = 900, active = true) {
  const prefersReducedMotion = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active || prefersReducedMotion) {
      setValue(target);
      return;
    }

    setValue(0);
    const start = performance.now();
    let raf = 0;

    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, prefersReducedMotion, active]);

  return value;
}

function SectionLabel({ styles, children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[9px] font-display font-extrabold uppercase tracking-[0.28em] sm:px-3 sm:py-1 sm:text-[10px] sm:tracking-[0.32em] ${className}`}
      style={{ background: styles.accent, color: styles.bg1 }}
    >
      {children}
    </span>
  );
}

function Serif({ className = "", children, style }) {
  return (
    <div className={`font-romantic italic leading-[1.05] ${className}`} style={style}>
      {children}
    </div>
  );
}

const cardVariants = {
  enter: {
    opacity: 0,
    y: 12,
    scale: 0.992,
    filter: "blur(4px)",
  },
  center: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
  },
  exit: {
    opacity: 0,
    y: -12,
    scale: 1.008,
    filter: "blur(4px)",
  },
};

function CardShell({ card, styles, direction, children }) {
  const reduceMotion = useReducedMotion();
  const bg = `radial-gradient(circle at 18% 18%, ${styles.b}22 0%, transparent 26%), radial-gradient(circle at 82% 26%, ${styles.a}18 0%, transparent 30%), radial-gradient(circle at 50% 78%, rgba(255,255,255,0.04) 0%, transparent 35%), linear-gradient(180deg, ${styles.bg1}, ${styles.bg2})`;
  const blob = BLOB_LAYOUT[card.act];

  return (
    <motion.div
      key={card.id}
      custom={direction}
      variants={cardVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: card.id === 11 || card.id === 19 || card.id === 25 || card.id === 27 ? 0.72 : 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
      style={{ background: bg, color: styles.a }}
    >
      <motion.div
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            `radial-gradient(circle at 15% 20%, ${styles.a}18 0%, transparent 30%), ` +
            `radial-gradient(circle at 80% 25%, ${styles.b}18 0%, transparent 34%), ` +
            `radial-gradient(circle at 55% 80%, ${styles.accent}18 0%, transparent 36%)`,
          backgroundSize: "140% 140%",
        }}
        animate={reduceMotion ? {} : { backgroundPosition: ["0% 0%", "100% 60%", "0% 0%"] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="absolute pointer-events-none blur-3xl"
        style={{ ...blob, width: blob.size, height: blob.size, opacity: 0.24, maxWidth: "90vw", maxHeight: "90vw" }}
        animate={reduceMotion ? {} : { x: [0, 42, -36, 24, 0], y: [0, -28, 36, -16, 0], rotate: [0, 8, -6, 4, 0], scale: [1, 1.08, 0.96, 1.05, 1] }}
        transition={{
          layout: { type: "spring", stiffness: 35, damping: 22, mass: 1.4 },
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg viewBox="-100 -100 200 200" className="h-full w-full">
          <path d={BLOB_PATH} fill={styles.accent} />
        </svg>
      </motion.div>

      <motion.div
        className="absolute left-1/2 top-[14%] h-32 w-[92vw] max-w-[1040px] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: `linear-gradient(90deg, ${styles.b}, ${styles.a})`, opacity: 0.26 }}
        animate={reduceMotion ? {} : { rotate: [0, 6, 0, -6, 0], scale: [1, 1.05, 1.01, 1.06, 1], x: [0, 18, -12, 10, 0], y: [0, -10, 8, -6, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -left-28 -top-28 h-[22rem] w-[22rem] rounded-full blur-3xl"
        style={{ background: styles.b, opacity: 0.16 }}
        animate={reduceMotion ? {} : { x: [0, 78, -60, 42, 0], y: [0, -58, 72, -34, 0], scale: [1, 1.12, 0.96, 1.08, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-32 -right-24 h-[24rem] w-[24rem] rounded-full blur-3xl"
        style={{ background: styles.a, opacity: 0.14 }}
        animate={reduceMotion ? {} : { x: [0, -82, 62, -46, 0], y: [0, 66, -54, 36, 0], scale: [1, 1.1, 0.95, 1.06, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          opacity: 0.035,
        }}
        animate={reduceMotion ? {} : { x: [0, 42, 0], y: [0, -30, 0] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,transparent_58%,rgba(0,0,0,0.24)_100%)]" />
      {children}
    </motion.div>
  );
}

function Chrome({ styles, index, total, isPlaying, progress, onRestart, onTogglePlay, onPrev, onNext, children }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Segmented story progress — one pill per card, like Wrapped's slides */}
      <div className="absolute left-2 right-2 top-2 z-20 flex gap-1 sm:left-6 sm:right-6 sm:top-6">
        {Array.from({ length: total }).map((_, i) => {
          const fill = i < index ? 100 : i === index ? progress * 100 : 0;
          return (
            <div key={i} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/15">
              <motion.div
                className="h-full rounded-full"
                style={{ background: `linear-gradient(90deg, ${styles.b}, ${styles.a})` }}
                animate={{ width: `${fill}%` }}
                transition={{ duration: i === index ? 0.08 : 0.22, ease: "linear" }}
              />
            </div>
          );
        })}
      </div>

      <div
        className="absolute left-3 top-7 z-20 rounded-full border border-white/10 bg-black/25 px-2.5 py-1 text-[9px] tracking-[0.18em] uppercase backdrop-blur-md sm:left-6 sm:top-12 sm:px-3 sm:py-1 sm:text-[11px] sm:tracking-[0.22em]"
        style={{ color: styles.muted }}
      >
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </div>

      <div className="absolute right-3 top-7 z-20 flex items-center gap-1.5 sm:right-6 sm:top-12 sm:gap-2">
        <button onClick={onRestart} className="rounded-full border border-white/10 bg-black/25 px-2.5 py-1.5 text-[9px] tracking-[0.16em] uppercase backdrop-blur-md transition hover:bg-white/10 sm:px-3 sm:py-2 sm:text-[11px] sm:tracking-[0.2em]" style={{ color: styles.muted }}>
          restart
        </button>
        <button onClick={onTogglePlay} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/25 px-2.5 py-1.5 text-[9px] tracking-[0.16em] uppercase backdrop-blur-md transition hover:bg-white/10 sm:gap-2 sm:px-3 sm:py-2 sm:text-[11px] sm:tracking-[0.2em]" style={{ color: styles.muted }}>
          {isPlaying ? <Pause className="h-3 w-3 sm:h-3.5 sm:w-3.5" /> : <Play className="h-3 w-3 sm:h-3.5 sm:w-3.5" />}
          <span className="hidden xs:inline">{isPlaying ? "pause" : "play"}</span>
        </button>
      </div>

      <motion.div className="absolute bottom-3 left-3 z-20 flex items-center gap-1.5 rounded-full border border-white/10 bg-black/25 px-2.5 py-1.5 text-[9px] tracking-[0.16em] uppercase backdrop-blur-md sm:bottom-6 sm:left-6 sm:gap-2 sm:px-3 sm:py-2 sm:text-[11px] sm:tracking-[0.2em]" style={{ color: styles.muted }} animate={reduceMotion ? {} : { opacity: [0.72, 1, 0.72] }} transition={{ duration: 2.2, repeat: Infinity }}>
        <Music2 className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
        {/* <span className="max-w-[34vw] truncate sm:max-w-none">{MUSIC_LABEL}</span> */}
      </motion.div>

      {/* Prev/Next nav — bottom-right corner on mobile (out of content's way),
          restored to vertically-centered side rails from sm: up */}
      <button
        aria-label="Previous card"
        className="absolute z-20 cursor-pointer rounded-full border border-white/15 bg-black/30 p-2.5 opacity-80 backdrop-blur-md transition hover:scale-105 hover:opacity-100 bottom-3 right-16 sm:bottom-auto sm:right-auto sm:left-5 sm:top-1/2 sm:-translate-y-1/2 sm:p-4"
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
      >
        <ChevronLeft className="h-4 w-4 sm:h-6 sm:w-6" />
      </button>
      <button
        aria-label="Next card"
        className="absolute z-20 cursor-pointer rounded-full border border-white/15 bg-black/30 p-2.5 opacity-80 backdrop-blur-md transition hover:scale-105 hover:opacity-100 bottom-3 right-3 sm:bottom-auto sm:right-5 sm:top-1/2 sm:-translate-y-1/2 sm:p-4"
        onClick={(e) => { e.stopPropagation(); onNext(); }}
      >
        <ChevronRight className="h-4 w-4 sm:h-6 sm:w-6" />
      </button>

      <div className="relative z-10 flex h-full w-full items-center justify-center px-4 py-9 sm:px-10 sm:py-10">{children}</div>
    </div>
  );
}

export default function DarkhaastWrappedPrototype() {
  const prefersReducedMotion = useReducedMotion();
  const [[index, direction], setPage] = useState([0, 0]);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState(""); // "", "done", "error"

  const current = cards[index];
  const styles = acts[current.act];
  const count12 = useAnimatedCount(daysSince(KISS_DATE), 1200, true);
  const count23 = useAnimatedCount(daysSince(LEAVE_DATE), 1200, true);
  const progressRef = useRef(0);
  const rafRef = useRef(0);
  const touchStartRef = useRef(null);

  const goTo = (newIndex) => {
    cancelAnimationFrame(rafRef.current);
    progressRef.current = 0;
    setProgress(0);

    setPage(([prev]) => {
      const next = clamp(newIndex, 0, cards.length - 1);
      return [next, next > prev ? 1 : next < prev ? -1 : 0];
    });
  };

  useEffect(() => {
    cancelAnimationFrame(rafRef.current);
    progressRef.current = 0;
    setProgress(0);
  }, [index]);

  useEffect(() => {
    cancelAnimationFrame(rafRef.current);
    if (!isPlaying) return;

    const durationMs = slideDuration(current) * 1000;
    const start = performance.now() - progressRef.current * durationMs;

    const tick = (now) => {
      const p = clamp((now - start) / durationMs, 0, 1);
      progressRef.current = p;
      setProgress(p);

      if (p >= 1) {
        if (index < cards.length - 1) {
          goTo(index + 1);
        } else {
          setIsPlaying(false);
        }
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [current, index, isPlaying]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goTo(index + 1);
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goTo(index - 1);
      }
      if (e.key === " ") {
        e.preventDefault();
        setIsPlaying((v) => !v);
      }
      if (e.key === "Escape") setPage([0, -1]);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [index]);

  const onTouchStart = (e) => {
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY, time: Date.now() };
  };

  const onTouchEnd = (e) => {
    const start = touchStartRef.current;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    const dt = Date.now() - start.time;
    touchStartRef.current = null;

    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) || dt > 700) return;

    if (dx < 0) goTo(index + 1);
    else goTo(index - 1);
  };

  const openSong = () => {
    if (!MUSIC_URL || MUSIC_URL.startsWith("[")) return;
    window.open(MUSIC_URL, "_blank", "noopener,noreferrer");
  };

  const downloadStoryImage = async () => {
    if (isSaving) return;
    setIsSaving(true);
    setSaveStatus("");

    try {
      try {
        await Promise.all([
          document.fonts.load("900 60px Sora"),
          document.fonts.load("700 28px Sora"),
          document.fonts.load("600 30px Sora"),
          document.fonts.load("italic 500 38px 'Cormorant Garamond'"),
        ]);
        await document.fonts.ready;
      } catch (fontErr) {
        // Non-fatal — fall back to default fonts if web fonts fail to load.
      }

      const card = cards[27]; // the screenshot card
      const s = acts[card.act];

      const W = 1080;
      const H = 1920;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");

      const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
      bgGrad.addColorStop(0, s.bg1);
      bgGrad.addColorStop(1, s.bg2);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      const glow = (cx, cy, r, color, alpha) => {
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        g.addColorStop(0, color);
        g.addColorStop(1, "transparent");
        ctx.globalAlpha = alpha;
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
        ctx.globalAlpha = 1;
      };
      glow(W * 0.18, H * 0.16, 700, s.b, 0.28);
      glow(W * 0.85, H * 0.3, 800, s.a, 0.18);
      glow(W * 0.5, H * 0.88, 950, s.accent, 0.18);

      const padX = 64;
      const cardX = padX;
      const cardY = 230;
      const cardW = W - padX * 2;
      const cardH = H - 460;
      roundRectPath(ctx, cardX, cardY, cardW, cardH, 56);
      ctx.fillStyle = "rgba(255,255,255,0.06)";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(255,255,255,0.12)";
      ctx.stroke();

      const cx = W / 2;
      let y = cardY + 110;

      ctx.font = "800 26px Sora, sans-serif";
      const chipText = "✓ SAVED";
      const chipPadX = 30;
      const chipW = ctx.measureText(chipText).width + chipPadX * 2;
      const chipH = 60;
      roundRectPath(ctx, cx - chipW / 2, y - chipH + 14, chipW, chipH, chipH / 2);
      ctx.fillStyle = s.accent;
      ctx.fill();
      ctx.fillStyle = s.bg1;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(chipText, cx, y - chipH / 2 + 14);
      ctx.textBaseline = "alphabetic";

      y += 90;

      ctx.fillStyle = s.a;
      ctx.font = "900 58px Sora, sans-serif";
      ctx.textAlign = "center";
      y = wrapCanvasText(ctx, card.label, cx, y, cardW - 100, 70) + 70;

      ctx.font = "600 26px Sora, sans-serif";
      ctx.fillStyle = "rgba(255,255,255,0.6)";
      ctx.fillText("FOR THE 3-MONTH CHAPTER", cx, y);
      y += 90;

      ctx.font = "italic 500 38px 'Cormorant Garamond', Georgia, serif";
      ctx.fillStyle = s.a;
      card.lines.forEach((line) => {
        const text = line
          .replace("[ANIMATED_DAYS]", String(count12))
          .replace("[DISTANCE_KM]", DISTANCE_KM);
        y = wrapCanvasText(ctx, text, cx, y, cardW - 120, 50);
        y += 54;
      });

      ctx.font = "700 26px Sora, sans-serif";
      ctx.fillStyle = "rgba(255,255,255,0.6)";
      ctx.fillText("THREE MONTHS OF US · 18 JUNE 2026", cx, cardY + cardH - 50);

      ctx.font = "700 28px Sora, sans-serif";
      ctx.fillStyle = s.muted;
      ctx.fillText("a darkhaast · wrapped", cx, H - 70);

      const dataUrl = canvas.toDataURL("image/png");
      const safeName = HER_NAME.replace(/[^a-z0-9]+/gi, "-").toLowerCase().replace(/^-+|-+$/g, "") || "wrapped";

      if (navigator.canShare && navigator.share) {
        try {
          const blob = await (await fetch(dataUrl)).blob();
          const file = new File([blob], `${safeName}-wrapped.png`, { type: "image/png" });
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({ files: [file], title: "Wrapped" });
            setSaveStatus("done");
            return;
          }
        } catch (shareErr) {
          // fall through to download
        }
      }

      const link = document.createElement("a");
      link.download = `${safeName}-wrapped.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setSaveStatus("done");
    } catch (err) {
      setSaveStatus("error");
    } finally {
      setIsSaving(false);
      setTimeout(() => setSaveStatus(""), 2400);
    }
  };

  const renderCard = () => {
    switch (current.type) {
      case "title":
        return (
          <div className="mx-auto w-full max-w-[540px] px-2 text-left sm:px-10">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28 }}>
              <SectionLabel styles={styles}>{current.eyebrow}</SectionLabel>
            </motion.div>
            <motion.h1
              className="mt-4 whitespace-pre-line font-display font-black leading-[0.87] tracking-[-0.07em]"
              style={{ fontSize: "clamp(40px, 14vw, 88px)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.34 }}
            >
              {current.big}
            </motion.h1>
            <motion.div className="mt-6 whitespace-pre-line text-[11px] tracking-[0.26em] uppercase sm:mt-7 sm:text-[12px] sm:tracking-[0.3em]" style={{ color: styles.muted }} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22, duration: 0.26 }}>
              {current.small}
            </motion.div>
            {/* <div className="mt-8 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] sm:mt-10 sm:text-[12px] sm:tracking-[0.24em]" style={{ color: styles.muted }}> */}
            {/* <Volume2 className="h-4 w-4" /> */}
            {/* <span>{MUSIC_LABEL}</span> */}
            {/* </div> */}
          </div>
        );

      case "algorithm":
        return (
          <div className="mx-auto w-full max-w-[540px] px-2 text-center sm:px-10">
            <motion.div
              className="font-display font-black leading-none tracking-[-0.09em]"
              style={{ fontSize: "clamp(70px, 26vw, 122px)" }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.42 }}
            >
              {current.big}
            </motion.div>
            <Serif className="mt-6 text-[24px] sm:text-[32px]">{current.serif}</Serif>
            <div className="mt-6 text-[11px] tracking-[0.24em] uppercase sm:text-[12px] sm:tracking-[0.28em]" style={{ color: styles.muted }}>{current.small}</div>
          </div>
        );

      case "detected":
        return (
          <div className="mx-auto w-full max-w-[540px] px-2 text-left sm:px-10">
            <SectionLabel styles={styles}>{current.label}</SectionLabel>
            <motion.div
              className="mt-5 font-display font-black leading-none tracking-[-0.09em]"
              style={{ fontSize: "clamp(54px, 20vw, 100px)" }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.28 }}
            >
              {current.big}
            </motion.div>
            <Serif className="mt-7 text-[24px] sm:text-[30px]">{current.serif}</Serif>
          </div>
        );

      case "genre":
        return (
          <div className="mx-auto w-full max-w-[540px] px-2 sm:px-10">
            <SectionLabel styles={styles}>{current.label}</SectionLabel>
            <div className="mt-7 space-y-3 sm:mt-8 sm:space-y-4">
              {current.lines.map((line, i) => (
                <motion.div key={line + i} className="font-romantic text-[22px] italic leading-[1.05] sm:text-[34px]" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15, duration: 0.28 }}>
                  {line}
                </motion.div>
              ))}
            </div>
            <div className="mt-8 text-[11px] tracking-[0.24em] uppercase sm:mt-10 sm:text-[12px] sm:tracking-[0.28em]" style={{ color: styles.muted }}>{current.foot}</div>
          </div>
        );

      case "timeline":
        return (
          <div className="mx-auto w-full max-w-[560px] px-2 sm:px-10">
            <SectionLabel styles={styles}>{current.label}</SectionLabel>
            <div className="mt-7 space-y-3 sm:mt-8 sm:space-y-4">
              {current.rows.map(([year, text], i) => (
                <motion.div key={year} className="flex items-end justify-between gap-3 border-b border-white/10 pb-2 text-[15px] sm:gap-4 sm:text-[20px]" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.12, duration: 0.26 }}>
                  <div className="font-display font-semibold tracking-wide text-white/72">{year}</div>
                  <div className={`text-right ${i === current.rows.length - 1 ? "text-[16px] text-white sm:text-[20px]" : "text-white/90"}`}>{text}</div>
                </motion.div>
              ))}
            </div>
          </div>
        );

      case "slowburn":
        return (
          <div className="mx-auto w-full max-w-[540px] px-2 text-center sm:px-10">
            <motion.div
              className="font-display font-black leading-none tracking-[-0.09em]"
              style={{ fontSize: "clamp(50px, 17vw, 100px)" }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {current.big}
            </motion.div>
            <Serif className="mt-6 whitespace-pre-line text-[20px] sm:text-[30px]">{current.serif}</Serif>
            <div className="mt-6 text-[11px] tracking-[0.24em] uppercase sm:text-[12px] sm:tracking-[0.28em]" style={{ color: styles.muted }}>{current.foot}</div>
          </div>
        );

      case "fated":
        return (
          <div className="mx-auto w-full max-w-[540px] px-2 text-center sm:px-10">
            <motion.div className="text-[24px] sm:text-[36px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.28 }}>{current.devanagari}</motion.div>
            <div className="mt-5 text-[12px] italic sm:text-[13px]" style={{ color: styles.muted }}>{current.translit}</div>
            <Serif className="mt-7 text-[19px] sm:text-[24px]">{current.serif}</Serif>
            <div className="mt-8 text-[11px] tracking-[0.22em] uppercase sm:text-[12px] sm:tracking-[0.26em]" style={{ color: styles.muted }}>{current.foot}</div>
          </div>
        );

      case "memory":
        return (
          <div className="mx-auto w-full max-w-[560px] px-2 sm:px-10">
            <SectionLabel styles={styles}>{current.label}</SectionLabel>
            <motion.div className="mt-6 rounded-[24px] border border-white/10 bg-white/5 p-4 backdrop-blur-sm sm:mt-7 sm:rounded-[28px] sm:p-6" initial={{ opacity: 0, y: 14, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.3 }}>
              <Serif className="text-[22px] sm:text-[32px]">{current.memory}</Serif>
            </motion.div>
            <div className="mt-7 max-w-[380px] text-[13px] leading-relaxed text-white/65 sm:mt-8 sm:text-[14px]">{current.foot}</div>
            <div className="mt-8 flex items-end justify-between gap-4 text-[11px] uppercase tracking-[0.22em] sm:mt-10 sm:text-[12px] sm:tracking-[0.26em]" style={{ color: styles.muted }}>
              <span>{current.saved}</span>
              <span>saved forever</span>
            </div>
          </div>
        );

      case "shift":
        return (
          <div className="mx-auto w-full max-w-[540px] px-2 text-center sm:px-10">
            <Serif className="whitespace-pre-line text-[26px] sm:text-[40px]">{current.serif}</Serif>
          </div>
        );

      case "date":
        return (
          <div className="mx-auto w-full max-w-[540px] px-2 text-center sm:px-10">
            <motion.div
              className="font-display font-black leading-none tracking-[-0.07em]"
              style={{ fontSize: "clamp(40px, 13vw, 100px)" }}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
            >
              {current.big}
            </motion.div>
            <Serif className="mt-6 text-[22px] sm:text-[30px]">{current.serif}</Serif>
            <div className="mt-6 text-[11px] tracking-[0.24em] uppercase sm:text-[12px] sm:tracking-[0.28em]" style={{ color: styles.muted }}>{current.foot}</div>
          </div>
        );

      case "dayssince":
        return (
          <div className="mx-auto w-full max-w-[540px] px-2 text-center sm:px-10">
            <SectionLabel styles={styles}>{current.label}</SectionLabel>
            <motion.div
              className="mt-6 font-display font-black leading-none tracking-[-0.09em]"
              style={{ fontSize: "clamp(56px, 22vw, 116px)" }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36 }}
            >
              {count12}
            </motion.div>
            <Serif className="mt-6 text-[22px] sm:text-[30px]">{current.serif}</Serif>
          </div>
        );

      case "conversation":
        return (
          <div className="mx-auto w-full max-w-[560px] px-2 sm:px-10">
            <SectionLabel styles={styles}>{current.label}</SectionLabel>
            <Serif className="mt-6 whitespace-pre-line text-[22px] sm:mt-7 sm:text-[32px]">{current.serif}</Serif>
            <div className="mt-8 flex flex-col gap-2 text-[11px] uppercase tracking-[0.22em] sm:mt-10 sm:flex-row sm:items-end sm:justify-between sm:gap-4 sm:text-[12px] sm:tracking-[0.26em]" style={{ color: styles.muted }}>
              <span>{current.left}</span>
              <span>{current.right}</span>
            </div>
          </div>
        );

      case "untranslatables":
      case "rotation":
        return (
          <div className="mx-auto w-full max-w-[560px] px-2 sm:px-10">
            <SectionLabel styles={styles}>{current.label}</SectionLabel>
            <div className="mt-6 space-y-3 sm:mt-7 sm:space-y-4">
              {current.lines.map((line, i) => (
                <motion.div key={line + i} className="text-[15px] leading-snug sm:text-[20px]" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.12, duration: 0.26 }}>
                  — {line}
                </motion.div>
              ))}
            </div>
            <div className="mt-7 text-[11px] uppercase tracking-[0.22em] sm:mt-8 sm:text-[12px] sm:tracking-[0.26em]" style={{ color: styles.muted }}>{current.foot}</div>
          </div>
        );

      case "voicenotes":
        return (
          <div className="mx-auto w-full max-w-[560px] px-2 sm:px-10">
            <SectionLabel styles={styles}>{current.label}</SectionLabel>
            <div className="mt-6 space-y-3 text-[15px] sm:mt-7 sm:space-y-4 sm:text-[18px]">
              {current.stats.map(([k, v], i) => (
                <motion.div key={k} className="flex items-baseline justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-2.5 backdrop-blur-sm sm:gap-4 sm:px-4 sm:py-3" initial={{ opacity: 0, y: 10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: i * 0.12, duration: 0.26 }}>
                  <span className="text-white/70">{k}</span>
                  <span className="font-display font-semibold">{v}</span>
                </motion.div>
              ))}
            </div>
            <Serif className="mt-7 text-[20px] sm:mt-8 sm:text-[26px]">{current.serif}</Serif>
          </div>
        );

      case "artist":
        return (
          <div className="mx-auto w-full max-w-[560px] px-2 text-left sm:px-10">
            <SectionLabel styles={styles}>{current.label}</SectionLabel>
            <div className="mt-6 text-[11px] uppercase tracking-[0.32em] text-white/55 sm:mt-7 sm:text-[12px] sm:tracking-[0.36em]">top artist</div>
            <motion.div
              className="mt-3 font-display font-black leading-[0.92] tracking-[-0.08em]"
              style={{ fontSize: "clamp(38px, 13vw, 86px)" }}
              initial={{ opacity: 0.18 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.42 }}
            >
              {current.name}
            </motion.div>
            <div className="mt-7 grid grid-cols-2 gap-2.5 text-[14px] sm:mt-8 sm:gap-3 sm:text-[18px]">
              {current.stats.map(([k, v], i) => (
                <motion.div key={k} className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2.5 backdrop-blur-sm sm:px-4 sm:py-3" initial={{ opacity: 0, y: 10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: i * 0.1, duration: 0.24 }}>
                  <div className="text-white/65">{k}</div>
                  <div className="mt-1 font-display font-semibold">{v}</div>
                </motion.div>
              ))}
            </div>
          </div>
        );

      case "compatibility":
        return (
          <div className="mx-auto w-full max-w-[540px] px-2 text-center sm:px-10">
            <SectionLabel styles={styles}>{current.label}</SectionLabel>
            <motion.div
              className="mx-auto mt-6 flex items-center justify-center rounded-full border border-white/12 bg-white/5 p-6 shadow-[0_0_80px_rgba(255,255,255,0.06)] sm:mt-7 sm:p-8"
              style={{ width: "min(70vw, 240px)", height: "min(70vw, 240px)" }}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.36 }}
            >
              <div className="font-display font-black leading-none tracking-[-0.08em]" style={{ fontSize: "clamp(26px, 9vw, 86px)" }}>{current.big}</div>
            </motion.div>
            <Serif className="mt-6 whitespace-pre-line text-[22px] sm:text-[30px]">{current.serif}</Serif>
            <div className="mt-6 text-[11px] uppercase tracking-[0.24em] sm:text-[12px] sm:tracking-[0.28em]" style={{ color: styles.muted }}>{current.foot}</div>
          </div>
        );

      case "duet":
        return (
          <div className="mx-auto w-full max-w-[560px] px-2 text-center sm:px-10">
            <SectionLabel styles={styles}>{current.label}</SectionLabel>
            <motion.div className="mt-6 flex flex-wrap items-center justify-center gap-2 font-display text-[15px] font-bold uppercase tracking-[0.14em] sm:mt-7 sm:gap-3 sm:text-[26px] sm:tracking-[0.18em]" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.32 }}>
              <span>{current.names[0]}</span>
              <Heart className="h-4 w-4 sm:h-5 sm:w-5" fill="currentColor" />
              <span>{current.names[1]}</span>
            </motion.div>
            <Serif className="mt-7 whitespace-pre-line text-[22px] sm:text-[32px]">{current.serif}</Serif>
            <div className="mt-8 text-[11px] uppercase tracking-[0.22em] sm:text-[12px] sm:tracking-[0.26em]" style={{ color: styles.muted }}>{current.foot}</div>
          </div>
        );

      case "transition":
        return (
          <div className="mx-auto w-full max-w-[540px] px-2 text-center sm:px-10">
            <div className="space-y-5 sm:space-y-7">
              {current.lines.map((line, i) => (
                <motion.div key={line} className="font-romantic italic" style={{ fontSize: "clamp(22px, 8vw, 42px)" }} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.95, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
                  {line}
                </motion.div>
              ))}
            </div>
          </div>
        );

      case "distance":
        return (
          <div className="mx-auto w-full max-w-[540px] px-2 text-center sm:px-10">
            <SectionLabel styles={styles}>{current.label}</SectionLabel>
            <motion.div
              className="mt-6 font-display font-black leading-none tracking-[-0.09em]"
              style={{ fontSize: "clamp(48px, 18vw, 110px)" }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              {current.big}
            </motion.div>
            <Serif className="mt-6 whitespace-pre-line text-[22px] sm:text-[30px]">{current.serif}</Serif>
          </div>
        );

      case "presence":
        return (
          <div className="mx-auto w-full max-w-[540px] px-2 text-center sm:px-10">
            <SectionLabel styles={styles}>{current.label}</SectionLabel>
            <Serif className="mt-6 text-[26px] sm:mt-7 sm:text-[40px]">{current.serif}</Serif>
            <motion.div
              className="mt-6 font-display font-black leading-none tracking-[-0.09em]"
              style={{ fontSize: "clamp(56px, 22vw, 108px)" }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36 }}
            >
              {count23}
            </motion.div>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-[11px] uppercase tracking-[0.2em] backdrop-blur-sm sm:text-[12px] sm:tracking-[0.25em]">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-current" />
              uninterrupted
            </div>
            <div className="mt-3 whitespace-pre-line text-[13px] text-white/70 sm:text-[14px]">{current.foot}</div>
          </div>
        );

      case "comingsoon":
        return (
          <div className="mx-auto w-full max-w-[560px] px-2 text-center sm:px-10">
            <div className="animate-pulse">
              <SectionLabel styles={styles}>{current.label}</SectionLabel>
            </div>
            <Serif className="mt-6 text-[26px] sm:mt-7 sm:text-[40px]">{current.serif}</Serif>
            <div className="mt-7 space-y-2.5 text-[15px] sm:mt-8 sm:space-y-3 sm:text-[18px]">
              {current.stats.map(([k, v], i) => (
                <motion.div key={k} className="flex justify-between gap-4 border-b border-white/10 pb-2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1, duration: 0.24 }}>
                  <span className="text-white/70">{k}</span>
                  <span className="font-display font-semibold">{v}</span>
                </motion.div>
              ))}
            </div>
            <motion.div className="mt-9 text-[11px] uppercase tracking-[0.26em] sm:mt-10 sm:text-[12px] sm:tracking-[0.3em]" style={{ color: styles.muted }} animate={prefersReducedMotion ? {} : { opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.4, repeat: Infinity }}>
              {current.foot}
            </motion.div>
          </div>
        );

      case "song":
        return (
          <div className="mx-auto w-full max-w-[560px] px-2 text-center sm:px-10">
            <Serif className="text-[20px] sm:text-[28px]">{current.serif}</Serif>
            <motion.div
              className="mt-6 font-display font-black leading-none tracking-[-0.09em] sm:mt-7"
              style={{ fontSize: "clamp(40px, 14vw, 72px)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.35 }}
            >
              {current.big}
            </motion.div>
            <div className="mt-6 text-[11px] uppercase tracking-[0.22em] sm:text-[13px] sm:tracking-[0.26em]" style={{ color: styles.muted }}>{current.small}</div>
            <Serif className="mt-7 text-[18px] sm:mt-8 sm:text-[24px]">{current.foot}</Serif>
          </div>
        );

      case "meaning":
        return (
          <div className="mx-auto w-full max-w-[540px] px-2 text-center sm:px-10">
            <motion.div style={{ fontSize: "clamp(28px, 9vw, 44px)" }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>{current.devanagari}</motion.div>
            <div className="mt-5 text-[12px] italic sm:text-[13px]" style={{ color: styles.muted }}>{current.translit}</div>
            <Serif className="mt-7 whitespace-pre-line text-[19px] sm:mt-8 sm:text-[28px]">{current.serif}</Serif>
            <motion.div className="mt-8 text-[16px] sm:mt-9 sm:text-[20px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.15, duration: 0.35 }}>
              {current.final}
            </motion.div>
          </div>
        );

      case "final":
        return (
          <div className="mx-auto flex w-full max-w-[560px] flex-col items-center px-2 text-center sm:px-10">
            <SectionLabel styles={styles}>3 MONTH ANNIVERSARY</SectionLabel>
            <Serif className="mt-6 text-[22px] sm:text-[32px]">{current.serif}</Serif>
            <div className="mt-5 max-w-[420px] text-[13px] leading-relaxed text-white/80 sm:text-[17px]">
              Three months in, and I haven't gotten used to the magic of calling you mine.
            </div>
            <div className="my-7 text-[16px] leading-tight sm:my-8 sm:text-[20px]">— — —</div>
            <div className="whitespace-pre-line font-display text-[20px] font-medium leading-tight text-white/92 sm:text-[28px]">{current.signature}</div>
            <div className="my-7 text-[16px] leading-tight sm:my-8 sm:text-[20px]">— — —</div>
            <button className="rounded-full border border-white/15 bg-white/7 px-5 py-3 text-[12px] tracking-[0.16em] uppercase backdrop-blur-md transition hover:bg-white/12 sm:text-[14px] sm:tracking-[0.2em]" onClick={(e) => { e.stopPropagation(); openSong(); }}>
              {current.button}
            </button>
            <div className="mt-5 text-[11px] uppercase tracking-[0.18em] sm:text-[12px] sm:tracking-[0.22em]" style={{ color: styles.muted }}>{current.subtitle}</div>
            <div className="mt-12 text-[11px] uppercase tracking-[0.24em] sm:text-[12px] sm:tracking-[0.28em]" style={{ color: styles.muted }}>{current.foot}</div>
          </div>
        );

      case "screenshot":
        return (
          <div className="mx-auto w-full max-w-[560px] px-2 sm:px-10">
            <div className="mx-auto max-w-[520px] rounded-[28px] border border-white/10 bg-white/6 p-5 text-center backdrop-blur-md sm:rounded-[34px] sm:p-8">
              <div className="mt-6 whitespace-pre-line font-display font-black leading-none tracking-[-0.04em]" style={{ fontSize: "clamp(22px, 8vw, 40px)" }}>
                {current.label}
              </div>
              <div className="mt-5 text-[11px] uppercase tracking-[0.24em] sm:text-[13px] sm:tracking-[0.28em]" style={{ color: styles.muted }}>
                For the 3-month chapter
              </div>
              <div className="mx-auto mt-7 w-fit space-y-3 text-[15px] leading-tight sm:mt-8 sm:space-y-4 sm:text-[20px]">
                {current.lines.map((line) => (
                  <div key={line}>{line.replace("[ANIMATED_DAYS]", String(count12)).replace("[DISTANCE_KM]", DISTANCE_KM)}</div>
                ))}
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  downloadStoryImage();
                }}
                disabled={isSaving}
                className="mx-auto mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[12px] font-display font-bold uppercase tracking-[0.22em] shadow-[0_8px_30px_rgba(0,0,0,0.25)] transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 sm:text-[13px] sm:tracking-[0.26em]"
                style={{ background: styles.accent, color: styles.bg1 }}
              >
                <Download className="h-4 w-4" />
                {isSaving ? "Saving…" : saveStatus === "done" ? "Saved!" : "Save to Photos"}
              </button>
              {saveStatus === "error" && (
                <div className="mt-3 text-[11px] uppercase tracking-[0.2em] text-rose-300">Couldn't save — try again</div>
              )}

              <div className="mt-7 text-[11px] uppercase tracking-[0.24em] sm:mt-8 sm:text-[13px] sm:tracking-[0.3em]" style={{ color: styles.muted }}>
                three months of us · 18 June 2026
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      className="relative h-screen w-screen select-none overflow-hidden touch-pan-y"
      style={{ background: `linear-gradient(180deg, ${styles.bg1}, ${styles.bg2})` }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800;900&family=Cormorant+Garamond:ital,wght@0,500;1,500;1,600&display=swap');
        .font-display { font-family: 'Sora', ui-sans-serif, system-ui, sans-serif; }
        .font-romantic { font-family: 'Cormorant Garamond', Georgia, serif; }
      `}</style>

      <AnimatePresence mode="wait" custom={direction} initial={false}>
        <CardShell key={current.id} card={current} styles={styles} direction={direction}>
          <Chrome
            styles={styles}
            index={index}
            total={cards.length}
            isPlaying={isPlaying}
            progress={progress}
            onRestart={() => {
              goTo(0);
              setIsPlaying(true);
            }}
            onTogglePlay={() => setIsPlaying((v) => !v)}
            onPrev={() => goTo(index - 1)}
            onNext={() => goTo(index + 1)}
          >
            <div className="relative w-full">{renderCard()}</div>
          </Chrome>
        </CardShell>
      </AnimatePresence>
    </div>
  );
}