import { useState, useEffect, useRef, useCallback } from "react";
import {
  Lock,
  CheckCircle2,
  Eye,
  AlertCircle,
  Video,
} from "lucide-react";

// Video passwords verified client-side (no backend dependency)
const VIDEO_PASSWORDS: Record<number, string> = {
  1: "DC5486",
  2: "DC58859",
  3: "DC2947",
  4: "DC7826",
};

interface VideoData {
  id: number;
  title: string;
  src: string;
  duration: number;
}

export interface VideoState {
  unlocked: boolean;
}

interface VideoCardProps {
  video: VideoData;
  videoState: VideoState;
  onUnlock: () => void;
  animationDelay: number;
}

export function VideoCard({
  video,
  videoState,
  onUnlock,
  animationDelay,
}: VideoCardProps) {
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [iframeLoading, setIframeLoading] = useState(true);

  const prevUnlockedRef = useRef(false);

  const isUnlocked = videoState.unlocked;

  // Reset iframe loading when video becomes unlocked
  useEffect(() => {
    if (isUnlocked && !prevUnlockedRef.current) {
      setIframeLoading(true);
    }
    prevUnlockedRef.current = isUnlocked;
  }, [isUnlocked]);

  const handleUnlock = useCallback(() => {
    if (!password.trim()) {
      setPasswordError("Please enter the access code.");
      return;
    }
    setPasswordError("");
    const correct = VIDEO_PASSWORDS[video.id];
    if (password.trim() !== correct) {
      setPasswordError("Incorrect access code. Please try again.");
      setPassword("");
    } else {
      onUnlock();
    }
  }, [password, video.id, onUnlock]);

  return (
    <article
      className="animate-fade-up glass-card rounded-2xl overflow-hidden transition-all duration-500 hover:gold-glow"
      style={{ animationDelay: `${animationDelay}ms` }}
      onContextMenu={(e) => e.preventDefault()}
    >
      {/* Card header */}
      <div
        className="px-6 py-5 flex items-center gap-4 border-b"
        style={{ borderColor: "rgba(201,168,76,0.15)" }}
      >
        {/* Video number badge */}
        <div
          className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
          style={{
            background: "linear-gradient(135deg, oklch(0.70 0.12 78), oklch(0.82 0.15 80))",
            color: "oklch(0.08 0.02 255)",
            fontFamily: "Cinzel, serif",
            boxShadow: "0 0 16px rgba(201, 168, 76, 0.3)",
          }}
        >
          {video.id}
        </div>

        <div className="flex-1 min-w-0">
          <p
            className="text-xs font-semibold tracking-[0.15em] uppercase mb-0.5"
            style={{ color: "oklch(0.70 0.12 78)", fontFamily: "Raleway, sans-serif" }}
          >
            Module {video.id}
          </p>
          <h3
            className="text-base sm:text-lg font-bold leading-tight text-foreground truncate"
            style={{ fontFamily: "Cinzel, serif", letterSpacing: "0.04em" }}
          >
            {video.title}
          </h3>
        </div>

        {/* Unlocked badge */}
        {isUnlocked && (
          <span
            className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
            style={{
              background: "rgba(201,168,76,0.12)",
              border: "1px solid rgba(201,168,76,0.3)",
              color: "oklch(0.82 0.15 80)",
              fontFamily: "Raleway, sans-serif",
              letterSpacing: "0.08em",
            }}
          >
            <CheckCircle2 size={12} /> Unlocked
          </span>
        )}
      </div>

      {/* Card body */}
      <div className="p-6">
        {/* PASSWORD REQUIRED */}
        {!isUnlocked && (
          <div className="flex flex-col items-center gap-6 py-8">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center animate-pulse-gold"
              style={{
                background: "rgba(201,168,76,0.1)",
                border: "2px solid rgba(201,168,76,0.3)",
              }}
            >
              <Lock
                size={28}
                style={{ color: "oklch(0.82 0.15 80)" }}
              />
            </div>
            <div className="text-center max-w-xs">
              <p
                className="text-sm mb-1 font-semibold"
                style={{ color: "oklch(0.82 0.15 80)", fontFamily: "Cinzel, serif", letterSpacing: "0.06em" }}
              >
                Access Code Required
              </p>
              <p
                className="text-xs"
                style={{ color: "oklch(0.55 0.04 255)" }}
              >
                Enter the access code provided by your trainer to unlock this module.
              </p>
            </div>

            <div className="w-full max-w-sm space-y-3">
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setPasswordError("");
                  }}
                  onKeyDown={(e) => e.key === "Enter" && handleUnlock()}
                  placeholder="Enter Access Code"
                  className="w-full px-4 py-3 rounded-xl text-sm text-foreground placeholder:opacity-40 outline-none transition-all"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: passwordError
                      ? "1px solid oklch(0.65 0.18 30)"
                      : "1px solid rgba(201,168,76,0.25)",
                    fontFamily: "Raleway, sans-serif",
                    letterSpacing: "0.15em",
                  }}
                />
              </div>

              {passwordError && (
                <div
                  className="flex items-center gap-2 text-xs px-3 py-2 rounded-lg"
                  style={{
                    background: "rgba(220,50,50,0.1)",
                    border: "1px solid rgba(220,50,50,0.2)",
                    color: "oklch(0.65 0.18 30)",
                  }}
                >
                  <AlertCircle size={12} />
                  {passwordError}
                </div>
              )}

              <button
                type="button"
                onClick={handleUnlock}
                className="btn-gold w-full py-3 rounded-xl text-sm flex items-center justify-center gap-2"
                style={{ fontFamily: "Cinzel, serif", letterSpacing: "0.1em" }}
              >
                <Eye size={16} /> Unlock Video
              </button>
            </div>
          </div>
        )}

        {/* PLAYING STATE */}
        {isUnlocked && (
          <div className="space-y-4 video-container">
            {/* Dyntube iframe */}
            <div
              className="relative w-full rounded-xl overflow-hidden"
              style={{
                paddingTop: "57.25%",
                border: "1px solid rgba(201,168,76,0.15)",
                background: "rgba(0,0,20,0.6)",
              }}
            >
              {/* Loading overlay */}
              {iframeLoading && (
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center gap-3 z-10"
                  style={{ background: "rgba(6,8,24,0.85)" }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center animate-pulse"
                    style={{
                      background: "rgba(201,168,76,0.1)",
                      border: "2px solid rgba(201,168,76,0.3)",
                    }}
                  >
                    <Video size={22} style={{ color: "oklch(0.82 0.15 80)" }} />
                  </div>
                  <p
                    className="text-xs font-medium tracking-wider"
                    style={{ color: "oklch(0.60 0.08 78)", fontFamily: "Raleway, sans-serif" }}
                  >
                    Loading video...
                  </p>
                </div>
              )}
              <iframe
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  bottom: 0,
                  right: 0,
                  width: "100%",
                  height: "100%",
                  border: "none",
                }}
                allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
                src={video.src}
                title={video.title}
                referrerPolicy="strict-origin-when-cross-origin"
                onLoad={() => setIframeLoading(false)}
              />
            </div>

            {/* Unlocked info bar */}
            <div
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl"
              style={{
                background: "rgba(201,168,76,0.06)",
                border: "1px solid rgba(201,168,76,0.12)",
              }}
            >
              <CheckCircle2 size={14} style={{ color: "oklch(0.70 0.12 78)" }} />
              <p
                className="text-xs"
                style={{ color: "oklch(0.65 0.08 78)", fontFamily: "Raleway, sans-serif" }}
              >
                Module unlocked — enjoy your training!
              </p>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
