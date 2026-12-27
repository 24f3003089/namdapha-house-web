"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, Volume2, VolumeX } from "lucide-react";
import { HOUSE } from "@/content/site";
import { Crest } from "@/components/site/Crest";
import { EmberCanvas } from "@/components/fx/EmberCanvas";

const STORAGE_KEY = "namdapha-intro-entered";
const REPLAY_EVENT = "namdapha:replay-intro";

/**
 * Generates a gentle, authentic-feeling ambient Namdapha rainforest bed
 * (distant river rush + canopy breeze + faint dusk cricket pulse) using the
 * Web Audio API — zero broken external audio links and instant toggle.
 */
function useRainforestAudio() {
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const [soundOn, setSoundOn] = useState(false);

  const stop = useCallback(() => {
    const ctx = ctxRef.current;
    const master = masterRef.current;
    if (ctx && master) {
      try {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
        master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.55);
      } catch {
        // Ignore teardown race
      }
    }
    setSoundOn(false);
  }, []);

  const toggle = useCallback(() => {
    if (soundOn) {
      stop();
      return;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = 0.0001;
      master.connect(ctx.destination);

      // Soft pink-noise buffer for distant Noa-Dihing river + canopy breeze
      const bufferSize = ctx.sampleRate * 4;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.969 * b2 + white * 0.153852;
        b3 = 0.8665 * b3 + white * 0.3104856;
        b4 = 0.55 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.016898;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
        b6 = white * 0.115926;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const lowpass = ctx.createBiquadFilter();
      lowpass.type = "lowpass";
      lowpass.frequency.value = 620;

      // Gentle breathing breeze modulation
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.11;
      lfoGain.gain.value = 260;
      lfo.connect(lfoGain);
      lfoGain.connect(lowpass.frequency);

      noise.connect(lowpass);
      lowpass.connect(master);

      // Subtle warm earth drone (very faint)
      const drone = ctx.createOscillator();
      const droneGain = ctx.createGain();
      drone.type = "sine";
      drone.frequency.value = 82.41; // Low E
      droneGain.gain.value = 0.025;
      drone.connect(droneGain);
      droneGain.connect(master);

      // Faint dusk cricket shimmer
      const cricket = ctx.createOscillator();
      const cricketFilter = ctx.createBiquadFilter();
      const cricketGain = ctx.createGain();
      const cricketLfo = ctx.createOscillator();
      const cricketLfoGain = ctx.createGain();

      cricket.type = "sine";
      cricket.frequency.value = 4150;
      cricketFilter.type = "bandpass";
      cricketFilter.frequency.value = 4150;
      cricketGain.gain.value = 0.0025;
      cricketLfo.frequency.value = 3.2;
      cricketLfoGain.gain.value = 0.0022;
      cricketLfo.connect(cricketLfoGain);
      cricketLfoGain.connect(cricketGain.gain);
      cricket.connect(cricketFilter);
      cricketFilter.connect(cricketGain);
      cricketGain.connect(master);

      noise.start();
      lfo.start();
      drone.start();
      cricket.start();
      cricketLfo.start();

      ctxRef.current = ctx;
      masterRef.current = master;
    }

    const ctx = ctxRef.current;
    const master = masterRef.current;
    if (!ctx || !master) return;
    if (ctx.state === "suspended") void ctx.resume();
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.42, ctx.currentTime + 0.9);
    setSoundOn(true);
  }, [soundOn, stop]);

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        void ctxRef.current.close().catch(() => undefined);
      }
    };
  }, []);

  return { soundOn, toggle, stop };
}

export function triggerReplayIntro() {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
  window.dispatchEvent(new Event(REPLAY_EVENT));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export function CinematicPortal() {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<"checking" | "open" | "entering" | "done">("checking");
  const { soundOn, toggle, stop } = useRainforestAudio();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(rawX, { stiffness: 60, damping: 20, mass: 0.6 });
  const py = useSpring(rawY, { stiffness: 60, damping: 20, mass: 0.6 });

  const bgX = useSpring(0, { stiffness: 45, damping: 24 });
  const bgY = useSpring(0, { stiffness: 45, damping: 24 });

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      try {
        const seen = sessionStorage.getItem(STORAGE_KEY) === "1";
        setPhase(seen ? "done" : "open");
      } catch {
        setPhase("open");
      }
    });

    const onReplay = () => {
      setPhase("open");
    };
    window.addEventListener(REPLAY_EVENT, onReplay);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener(REPLAY_EVENT, onReplay);
    };
  }, []);

  // Lock body scroll while portal is covering viewport
  useEffect(() => {
    if (phase === "open" || phase === "entering") {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
    document.body.style.overflow = "";
    return undefined;
  }, [phase]);

  // Allow Escape key to skip intro immediately
  useEffect(() => {
    if (phase !== "open") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") skipIntro();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || phase !== "open") return;
    const nx = event.clientX / window.innerWidth - 0.5;
    const ny = event.clientY / window.innerHeight - 0.5;
    rawX.set(nx * 14);
    rawY.set(ny * 10);
    bgX.set(nx * -22);
    bgY.set(ny * -14);
  };

  function persistEntered() {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore storage errors
    }
  }

  function skipIntro() {
    persistEntered();
    stop();
    setPhase("done");
  }

  function enterHouse() {
    persistEntered();
    if (prefersReduced) {
      stop();
      setPhase("done");
      return;
    }
    setPhase("entering");
    window.setTimeout(() => {
      stop();
      setPhase("done");
    }, 950);
  }

  const isVisible = phase === "open" || phase === "entering";

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          key="cinematic-portal"
          role="dialog"
          aria-modal="true"
          aria-label="Welcome to Namdapha House"
          onMouseMove={handleMouseMove}
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === "entering" ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: phase === "entering" ? 0.55 : 0.4, delay: phase === "entering" ? 0.42 : 0, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex min-h-screen flex-col justify-between overflow-hidden bg-charcoal text-ivory"
        >
          {/* Parallax rainforest stone-arch backdrop */}
          <motion.div
            style={prefersReduced ? undefined : { x: bgX, y: bgY }}
            animate={
              phase === "entering"
                ? { scale: 1.55, filter: "blur(6px)" }
                : { scale: 1.08, filter: "blur(0px)" }
            }
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute -inset-8"
          >
            <Image
              src="/images/namdapha-portal-arch.jpg"
              alt="Moss-covered stone archway overlooking the misty Namdapha rainforest canyon"
              fill
              priority
              sizes="100vw"
              quality={90}
              className="object-cover object-center brightness-[0.82] contrast-[1.06]"
            />
          </motion.div>

          {/* Drifting mist layers that part open on Enter */}
          <motion.div
            aria-hidden="true"
            animate={
              phase === "entering"
                ? { x: "-38%", opacity: 0 }
                : { x: "0%", opacity: 0.5 }
            }
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-y-0 left-0 w-3/5 bg-gradient-to-r from-[#180f0d]/95 via-[#2a1712]/55 to-transparent"
          />
          <motion.div
            aria-hidden="true"
            animate={
              phase === "entering"
                ? { x: "38%", opacity: 0 }
                : { x: "0%", opacity: 0.5 }
            }
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-y-0 right-0 w-3/5 bg-gradient-to-l from-[#180f0d]/95 via-[#2a1712]/55 to-transparent"
          />

          {/* Warm golden volumetric sunbeam glow & Oxblood cinematic vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 68% 60% at 50% 46%, rgba(255,181,55,0.16) 0%, rgba(102,31,25,0.28) 54%, rgba(24,15,13,0.92) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#180f0d]/90 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#180f0d]/95 to-transparent"
          />

          {/* Subtle golden floating spore / ember particles */}
          <EmberCanvas count={48} className="absolute inset-0 h-full w-full" />

          {/* Top Bar (Minimal) */}
          <div className="relative z-20 flex items-center justify-between px-6 py-5 sm:px-10 sm:py-7">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-ivory/85 sm:text-xs">
              {HOUSE.programme}
            </span>
            <button
              type="button"
              onClick={skipIntro}
              className="group inline-flex items-center gap-1.5 rounded-full border border-ivory/20 bg-charcoal/50 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ivory/85 backdrop-blur-md transition-colors hover:border-saffron/60 hover:bg-oxblood/45 hover:text-saffron"
            >
              Skip intro
              <ArrowUpRight
                size={13}
                aria-hidden="true"
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>
          </div>

          {/* Centerpiece Portal Composition */}
          <motion.div
            style={prefersReduced ? undefined : { x: px, y: py }}
            animate={
              phase === "entering"
                ? { scale: 1.24, opacity: 0, filter: "blur(4px)" }
                : { scale: 1, opacity: 1, filter: "blur(0px)" }
            }
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-20 mx-auto flex max-w-2xl flex-col items-center px-6 text-center"
          >
            {/* Original Purple Namdapha House Emblem framed inside the archway */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="relative mb-6 flex items-center justify-center sm:mb-7"
            >
              {/* Soft carved stone ring behind the purple crest */}
              <span
                aria-hidden="true"
                className="absolute -inset-4 rounded-full border border-saffron/30 bg-charcoal/45 shadow-[0_0_55px_rgba(255,105,41,0.28)] backdrop-blur-[2px]"
              />
              <span
                aria-hidden="true"
                className="absolute -inset-7 rounded-full border border-saffron/12"
              />
              <Crest size={88} halo title="Namdapha House Purple Emblem" />
            </motion.div>

            {/* Embossed Fiery-Gold Title */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="text-gold-emboss font-display text-5xl font-bold tracking-[0.14em] sm:text-7xl md:text-[5.25rem]"
            >
              NAMDAPHA
            </motion.h1>

            {/* Tracked-out subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2 font-display text-sm font-semibold tracking-[0.58em] text-saffron-soft sm:text-base"
            >
              {HOUSE.subbrand}
            </motion.p>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.34 }}
              className="mt-4 font-serif text-xl italic tracking-wide text-ivory/90 sm:text-2xl"
            >
              &ldquo;{HOUSE.tagline}&rdquo;
            </motion.p>

            {/* Primary CTA Pill Button */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 sm:mt-10"
            >
              <button
                type="button"
                onClick={enterHouse}
                disabled={phase === "entering"}
                data-cursor-label="Enter"
                className="btn btn-ember group px-8 py-4 text-sm tracking-[0.08em] uppercase sm:px-9 sm:py-4 sm:text-[15px]"
              >
                Enter the House
                <ArrowRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
            </motion.div>
          </motion.div>

          {/* Bottom Corners */}
          <div className="relative z-20 flex items-center justify-between px-6 py-5 sm:px-10 sm:py-7">
            <button
              type="button"
              onClick={toggle}
              aria-pressed={soundOn}
              className="inline-flex items-center gap-2 rounded-full border border-ivory/20 bg-charcoal/55 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/85 backdrop-blur-md transition-colors hover:border-saffron/60 hover:text-saffron"
            >
              {soundOn ? (
                <Volume2 size={14} className="text-saffron" aria-hidden="true" />
              ) : (
                <VolumeX size={14} className="text-ivory/65" aria-hidden="true" />
              )}
              {soundOn ? "Sound on" : "Sound off"}
            </button>

            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-ivory/70 sm:text-[11px]">
              IITM BS // STUDENT COMMUNITY
            </span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
