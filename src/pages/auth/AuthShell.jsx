import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { ShieldCheck } from "lucide-react";
import { useViewTransition } from "../../hooks/useViewTransition";

/**
 * AuthShell — left visual panel + right form panel used by Login/Signup pages.
 *
 * HOW TO ADD YOUR OWN IMAGE OR VIDEO
 * -----------------------------------
 * 1. Put your file inside:  src/assets/media/
 *      e.g. src/assets/media/login-hero.jpg
 *      e.g. src/assets/media/login-hero.mp4
 *
 * 2. Import it at the top of the page that uses <AuthShell> (Login.jsx / Signup.jsx):
 *      import heroImage from "../../assets/media/login-hero.jpg";
 *      // or
 *      import heroVideo from "../../assets/media/login-hero.mp4";
 *
 * 3. Pass it in as a prop:
 *      <AuthShell mediaType="image" mediaSrc={heroImage} ...>
 *      // or
 *      <AuthShell mediaType="video" mediaSrc={heroVideo} ...>
 *
 * That's it — no other file needs to change. If you don't pass mediaSrc,
 * a placeholder box is shown instead so the layout never breaks.
 */
export default function AuthShell({ children, mediaType = "image", mediaSrc, mediaList = [], quote, author, showHealthTips = true }) {
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const videoRef = useRef(null);
  
  // Use mediaList if provided, otherwise use single mediaSrc
  const effectiveMediaList = mediaList.length > 0 ? mediaList : (mediaSrc ? [mediaSrc] : []);
  const currentMedia = effectiveMediaList[currentMediaIndex];

  // Detect media type based on file extension
  const getMediaType = (src) => {
    if (typeof src !== 'string') return mediaType;
    if (src.endsWith('.mp4') || src.endsWith('.webm') || src.endsWith('.mov')) return 'video';
    return 'image';
  };

  const currentMediaType = effectiveMediaList.length > 0 ? getMediaType(currentMedia) : mediaType;
  
  // Generate poster frame path (first frame of video or fallback image)
  const getPosterFrame = (videoSrc) => {
    if (!videoSrc) return null;
    // Use a static poster image if available, otherwise use first image from mediaList
    const firstImage = effectiveMediaList.find(src => getMediaType(src) === 'image');
    return firstImage || null;
  };

  useEffect(() => {
    if (effectiveMediaList.length <= 1) return;
    
    const interval = setInterval(() => {
      setCurrentMediaIndex((prev) => (prev + 1) % effectiveMediaList.length);
    }, 5000); // Change media every 5 seconds

    return () => clearInterval(interval);
  }, [effectiveMediaList.length]);

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-white" data-view-transition="auth-shell">

      {/* ══════════════ LEFT VISUAL PANEL ══════════════ */}
      <div className="relative hidden lg:flex flex-col p-9 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/30">

        {/* ── Decorative gradient orbs ── */}
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-teal-400/20 via-cyan-300/10 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-16 w-[450px] h-[450px] rounded-full bg-gradient-to-tl from-indigo-400/15 via-violet-300/10 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-cyan-400/5 blur-2xl pointer-events-none" />

        {/* ── Subtle grid overlay ── */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,165,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(14,165,165,0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />

        {/* ── Media frame (AT THE TOP) ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 mb-6"
        >
          {/* Glow halo */}
          <div className="absolute inset-0 bg-gradient-to-br from-teal-300/20 to-cyan-300/10 blur-2xl rounded-[2rem]" />

          <div className={`relative rounded-[1.75rem] overflow-hidden shadow-2xl shadow-teal-100/60 border border-white/80 ${showHealthTips ? 'h-64 lg:h-72' : 'h-80 lg:h-96'}`}>
            {/* Gradient border */}
            <div className="absolute inset-0 rounded-[1.75rem] p-[1.5px] bg-gradient-to-br from-teal-400/50 via-cyan-300/30 to-indigo-300/40 pointer-events-none z-10" />

            <AnimatePresence mode="wait">
              {currentMedia && currentMediaType === "image" && (
                <motion.img
                  key={`img-${currentMediaIndex}`}
                  src={currentMedia}
                  alt="Healthcare"
                  className="w-full h-full object-cover object-top"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.6 }}
                  loading="eager"
                />
              )}
              {currentMedia && currentMediaType === "video" && (
                <motion.div
                  key={`vid-${currentMediaIndex}`}
                  className="w-full h-full relative"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  {/* Poster frame to prevent flash */}
                  {!isVideoLoaded && getPosterFrame(currentMedia) && (
                    <img
                      src={getPosterFrame(currentMedia)}
                      alt="Loading video"
                      className="absolute inset-0 w-full h-full object-cover object-top"
                    />
                  )}
                  
                  <video
                    ref={videoRef}
                    src={currentMedia}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    poster={getPosterFrame(currentMedia)}
                    onLoadedData={() => setIsVideoLoaded(true)}
                    onCanPlay={() => setIsVideoLoaded(true)}
                    className={`w-full h-full object-cover object-top transition-opacity duration-500 ${
                      isVideoLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                  
                  {effectiveMediaList.length === 1 && (
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />
                      <div className="absolute left-5 bottom-5 right-5">
                        <TypingText
                          phrases={[
                            "AI-powered summaries for faster consultations.",
                            "Upload reports and get instant insights.",
                            "Track patient health trends in real time.",
                            "Secure, verified doctor recommendations.",
                          ]}
                        />
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {!currentMedia && (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-teal-50 to-cyan-50">
                <p className="text-slate-400 text-sm px-6 text-center font-medium">Pass mediaSrc or mediaList to show media here</p>
              </div>
            )}

            {/* Carousel dots */}
            {effectiveMediaList.length > 1 && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                {effectiveMediaList.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentMediaIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === currentMediaIndex
                        ? "w-6 bg-gradient-to-r from-teal-400 to-cyan-400"
                        : "w-1.5 bg-white/50 hover:bg-white/80"
                    }`}
                    aria-label={`Go to media ${idx + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </motion.div>

        {/* ── Logo (Moved below video) ── */}
        <Link to="/welcome" className="relative z-10 flex items-center gap-3 mb-4">
          <div className="relative">
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-teal-400/30 to-cyan-400/20 blur-md" />
            <img src={new URL("../../assets/logo.png", import.meta.url).href} alt="MediMind AI" className="relative h-10 w-10" />
          </div>
          <div>
            <span className="font-display font-bold text-slate-900 text-xl block leading-none">MediMind AI</span>
            <span className="font-mono text-[9px] tracking-[0.2em] bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent uppercase">Clinical Intelligence</span>
          </div>
        </Link>

        {/* ── Health Tips (optional) - Moved below logo ── */}
        {showHealthTips && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="relative z-10 bg-white/70 backdrop-blur-sm border border-teal-100 rounded-2xl p-5 shadow-sm mb-auto"
          >
            <h3 className="text-slate-800 font-bold text-xs mb-3 flex items-center gap-2">
              <span className="h-5 w-5 rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center text-white text-[9px]">💡</span>
              Quick Health Tips
            </h3>
            <div className="space-y-2">
              {[
                "Stay hydrated — 8–10 glasses of water daily",
                "Exercise regularly — 30 min boosts immunity",
                "Monitor vital signs with MediMind AI",
                "Sleep well — 7–9 hours ensures body recovery",
              ].map((tip, i) => (
                <div key={i} className="flex gap-2 text-xs">
                  <span className="text-teal-500 mt-0.5 shrink-0">✓</span>
                  <p className="text-slate-600">{tip}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ── Quote & security badge (automatically pushed to bottom) ── */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="relative z-10 mt-auto"
        >
          {/* Quote card */}
          <div className="bg-white/80 backdrop-blur-sm border border-slate-100 rounded-2xl p-5 shadow-sm mb-4">
            <div className="text-2xl text-teal-400 font-serif leading-none mb-2">"</div>
            <p className="text-slate-700 text-sm leading-relaxed font-display font-medium">{quote}</p>
            <p className="text-slate-400 text-xs mt-2.5 font-medium">{author}</p>
          </div>

          {/* Security badge */}
          <div className="flex items-center gap-2 px-1">
            <div className="h-6 w-6 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shrink-0">
              <ShieldCheck size={12} className="text-white" />
            </div>
            <span className="font-mono text-[9.5px] tracking-[0.14em] text-slate-400 uppercase">
              Session secured · AES-256 · End-to-end encrypted
            </span>
          </div>
        </motion.div>
      </div>

      {/* ══════════════ RIGHT FORM PANEL ══════════════ */}
      <div className="relative flex items-center justify-center p-6 md:p-10 bg-white">
        {/* Very subtle top gradient */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-200/60 to-transparent" />

        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <Link to="/welcome" className="lg:hidden flex items-center gap-2.5 mb-8 justify-center">
            <img src={new URL("../../assets/logo.png", import.meta.url).href} alt="MediMind AI" className="h-8 w-8" />
            <span className="font-display font-bold text-lg text-slate-900">MediMind AI</span>
          </Link>

          {children}
        </div>
      </div>
    </div>
  );
}

function TypingText({ phrases = [], speed = 60, pause = 1400 }) {
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    let timer;
    const current = phrases[index % phrases.length] || "";

    if (typing) {
      timer = setTimeout(() => {
        setDisplay(current.slice(0, display.length + 1));
        if (display.length + 1 === current.length) setTyping(false);
      }, speed);
    } else {
      timer = setTimeout(() => {
        setTyping(true);
        setIndex((i) => (i + 1) % phrases.length);
        setDisplay("");
      }, pause);
    }

    return () => clearTimeout(timer);
  }, [display, typing, index]);

  return (
    <div className="text-white">
      <div className="text-sm md:text-base font-semibold drop-shadow-sm">{display}<span className="animate-pulse">|</span></div>
      <div className="text-xs text-white/70 mt-1">Explore AI-driven health insights</div>
    </div>
  );
}