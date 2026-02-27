import { useRef, useState, useCallback } from "react";
import { Toaster } from "@/components/ui/sonner";
import { Award, ChevronDown, Heart, Star, Trophy } from "lucide-react";
import { StarField } from "./components/StarField";
import { VideoCard } from "./components/VideoCard";
import type { VideoState } from "./components/VideoCard";

const VIDEOS = [
  {
    id: 1,
    title: "HOW TO EARN MONEY ONLINE",
    src: "https://videos.dyntube.com/iframes/Rdz2q1xXNUOjazZYtwUL3w",
    duration: 1800,
  },
  {
    id: 2,
    title: "CLARITY OF FOREVER",
    src: "https://videos.dyntube.com/iframes/lXSGjSkvXUuZXyQaEgUYg",
    duration: 2400,
  },
  {
    id: 3,
    title: "BACKBONE OF FLP",
    src: "https://videos.dyntube.com/iframes/ENIkjUTxq0aNZeQLqL7ZFw",
    duration: 2700,
  },
  {
    id: 4,
    title: "MARKETING PLAN OF FLP",
    src: "https://videos.dyntube.com/iframes/JE8JEvh1lkiF5A3hNALLnQ",
    duration: 2100,
  },
] as const;

const INITIAL_VIDEO_STATES: VideoState[] = [
  { unlocked: false },
  { unlocked: false },
  { unlocked: false },
  { unlocked: false },
];

export default function App() {
  const trainingRef = useRef<HTMLDivElement>(null);

  const [videoStates, setVideoStates] = useState<VideoState[]>(INITIAL_VIDEO_STATES);

  const handleUnlock = useCallback((index: number) => {
    setVideoStates((prev) =>
      prev.map((v, i) => (i === index ? { ...v, unlocked: true } : v))
    );
  }, []);

  const scrollToTraining = () => {
    trainingRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="min-h-screen"
      style={{
        background:
          "radial-gradient(ellipse 100% 80% at 50% 0%, oklch(0.14 0.05 265) 0%, oklch(0.08 0.03 255) 50%, oklch(0.06 0.02 250) 100%)",
      }}
    >
      <Toaster />

      {/* ── NAVBAR ── */}
      <header className="navbar-glass fixed top-0 left-0 right-0 z-50">
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo + name */}
          <a href="/#" className="flex items-center gap-3 shrink-0">
            <img
              src="/assets/uploads/IMG_0456-1.jpeg"
              alt="Dreams Chasers 64 Logo"
              className="w-10 h-10 rounded-full object-cover"
              style={{ border: "2px solid rgba(201,168,76,0.4)" }}
            />
            <div className="hidden sm:block">
              <span
                className="text-sm font-bold leading-none"
                style={{
                  fontFamily: "Cinzel, serif",
                  letterSpacing: "0.08em",
                  background: "linear-gradient(90deg, oklch(0.82 0.15 80), oklch(0.95 0.18 85))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                DREAMS CHASERS 64
              </span>
            </div>
          </a>

          {/* CTA */}
          <button
            type="button"
            onClick={scrollToTraining}
            className="btn-gold px-4 py-2 rounded-lg text-xs sm:text-sm"
          >
            Start Training
          </button>
        </nav>
      </header>

      {/* ── HERO SECTION ── */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center px-4 text-center overflow-hidden pt-16"
      >
        <StarField />

        {/* Decorative ring behind logo */}
        <div
          className="absolute w-72 h-72 rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col items-center gap-8 max-w-3xl">
          {/* Logo */}
          <div className="animate-fade-up animate-float">
            <div
              className="relative w-36 h-36 sm:w-48 sm:h-48 rounded-full overflow-hidden"
              style={{
                border: "3px solid rgba(201,168,76,0.5)",
                boxShadow: "0 0 40px rgba(201,168,76,0.25), 0 0 100px rgba(201,168,76,0.08)",
              }}
            >
              <img
                src="/assets/uploads/IMG_0456-1.jpeg"
                alt="Dreams Chasers 64"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Community name */}
          <div className="animate-fade-up delay-100">
            <p
              className="text-xs sm:text-sm tracking-[0.35em] uppercase mb-2 font-semibold"
              style={{ color: "oklch(0.70 0.12 78)", fontFamily: "Raleway, sans-serif" }}
            >
              — Elite Training Community —
            </p>
            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-tight text-gold-shimmer"
              style={{ fontFamily: "Cinzel, serif", letterSpacing: "0.05em" }}
            >
              DREAMS CHASERS
              <br />
              <span
                style={{
                  fontSize: "0.6em",
                  background: "linear-gradient(90deg, oklch(0.82 0.15 80), oklch(0.95 0.18 85))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  letterSpacing: "0.3em",
                }}
              >
                64
              </span>
            </h1>
          </div>

          {/* Headline */}
          <div className="animate-fade-up delay-200">
            <h2
              className="text-xl sm:text-2xl md:text-3xl font-bold leading-snug text-foreground"
              style={{ fontFamily: "Cinzel, serif", letterSpacing: "0.03em" }}
            >
              Chase Your Dreams.{" "}
              <span className="text-gold-gradient">Build Your Legacy.</span>
            </h2>
          </div>

          {/* Tagline */}
          <div className="animate-fade-up delay-300">
            <p
              className="text-sm sm:text-base md:text-lg leading-relaxed max-w-xl opacity-80"
              style={{ color: "oklch(0.78 0.03 255)", fontFamily: "Raleway, sans-serif", fontWeight: 300 }}
            >
              Join the elite community transforming lives through knowledge,
              action, and unstoppable determination.
            </p>
          </div>

          {/* Stats row */}
          <div className="animate-fade-up delay-400 flex gap-6 sm:gap-10">
            {[
              { icon: <Trophy size={16} />, label: "4 Modules" },
              { icon: <Award size={16} />, label: "Expert Training" },
              { icon: <Star size={16} />, label: "Elite Community" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center gap-1.5"
              >
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{
                    background: "rgba(201,168,76,0.1)",
                    border: "1px solid rgba(201,168,76,0.25)",
                    color: "oklch(0.82 0.15 80)",
                  }}
                >
                  {item.icon}
                </div>
                <span
                  className="text-xs font-semibold tracking-wider"
                  style={{ color: "oklch(0.65 0.06 255)", fontFamily: "Raleway, sans-serif" }}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="animate-fade-up delay-500">
            <button
              type="button"
              onClick={scrollToTraining}
              className="btn-gold px-10 py-4 rounded-xl text-sm sm:text-base"
              style={{ fontFamily: "Cinzel, serif", letterSpacing: "0.12em" }}
            >
              Begin Your Journey
            </button>
          </div>

          {/* Scroll indicator */}
          <div className="animate-fade-up delay-600">
            <button
              type="button"
              onClick={scrollToTraining}
              className="flex flex-col items-center gap-1 opacity-40 hover:opacity-70 transition-opacity"
              aria-label="Scroll to training"
            >
              <span
                className="text-xs tracking-widest uppercase"
                style={{ fontFamily: "Raleway, sans-serif", color: "oklch(0.70 0.12 78)" }}
              >
                Scroll
              </span>
              <ChevronDown
                size={18}
                style={{ color: "oklch(0.70 0.12 78)" }}
                className="animate-bounce"
              />
            </button>
          </div>
        </div>
      </section>

      {/* ── TRAINING SECTION ── */}
      <section
        id="training"
        ref={trainingRef}
        className="relative px-4 pb-24 pt-16"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(0,0,20,0.4) 20%)",
        }}
      >
        {/* Section header */}
        <div className="max-w-2xl mx-auto text-center mb-14">
          <div className="animate-fade-up">
            <p
              className="text-xs tracking-[0.3em] uppercase mb-3 font-semibold"
              style={{ color: "oklch(0.70 0.12 78)", fontFamily: "Raleway, sans-serif" }}
            >
              — Your Path to Success —
            </p>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4"
              style={{
                fontFamily: "Cinzel, serif",
                letterSpacing: "0.05em",
                background: "linear-gradient(135deg, oklch(0.82 0.15 80), oklch(0.95 0.18 85), oklch(0.75 0.12 78))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Your Training Journey
            </h2>
            <p
              className="text-sm sm:text-base opacity-70"
              style={{ color: "oklch(0.78 0.03 255)", fontFamily: "Raleway, sans-serif" }}
            >
              Each module is independently accessible. Enter the access code
              for any video to unlock and watch it instantly.
            </p>
          </div>
        </div>

        {/* Video cards */}
        <div className="max-w-3xl mx-auto space-y-6">
          {VIDEOS.map((video, index) => (
            <VideoCard
              key={video.id}
              video={video}
              videoState={videoStates[index]}
              onUnlock={() => handleUnlock(index)}
              animationDelay={index * 150}
            />
          ))}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        className="py-8 text-center"
        style={{
          borderTop: "1px solid rgba(201,168,76,0.1)",
          background: "rgba(0,0,20,0.3)",
        }}
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 mb-3">
            <img
              src="/assets/uploads/IMG_0456-1.jpeg"
              alt="Dreams Chasers 64"
              className="w-8 h-8 rounded-full object-cover opacity-60"
              style={{ border: "1px solid rgba(201,168,76,0.3)" }}
            />
            <span
              className="text-sm font-bold tracking-widest"
              style={{
                fontFamily: "Cinzel, serif",
                background: "linear-gradient(90deg, oklch(0.65 0.10 78), oklch(0.78 0.14 82))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              DREAMS CHASERS 64
            </span>
          </div>
          <p
            className="text-xs flex items-center justify-center gap-1.5 flex-wrap"
            style={{ color: "oklch(0.45 0.04 255)", fontFamily: "Raleway, sans-serif" }}
          >
            © 2026. Built with{" "}
            <Heart
              size={12}
              style={{ color: "oklch(0.70 0.12 78)" }}
              className="inline"
              fill="currentColor"
            />{" "}
            using{" "}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-opacity hover:opacity-100 underline underline-offset-2"
              style={{ color: "oklch(0.65 0.10 78)", opacity: 0.8 }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
