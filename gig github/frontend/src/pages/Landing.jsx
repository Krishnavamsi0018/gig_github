import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import {
  Shield,
  Zap,
  Lock,
  Award,
  ArrowRight,
  ChevronRight,
  Users,
  TrendingUp,
  Globe,
  Sparkles,
} from "lucide-react";
import Particles from "@/components/ui/particles";

/* ─── Spotlight mouse tracker ─── */
function Spotlight() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);
  return <div ref={ref} className="spotlight" />;
}

/* ─── Animated counter ─── */
function Counter({ target, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const seen = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !seen.current) {
          seen.current = true;
          const num = parseFloat(target);
          const dur = 1800;
          const steps = 60;
          let i = 0;
          const t = setInterval(() => {
            i++;
            setCount(+(num * (i / steps)).toFixed(1));
            if (i >= steps) {
              setCount(num);
              clearInterval(t);
            }
          }, dur / steps);
        }
      },
      { threshold: 0.5 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);
  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

/* ─── Floating particle ─── */
function Particle({ style }) {
  return (
    <motion.div
      className="absolute rounded-full bg-amber-400/20"
      style={style}
      animate={{ y: [0, -30, 0], opacity: [0.2, 0.6, 0.2] }}
      transition={{
        duration: 4 + Math.random() * 3,
        repeat: Infinity,
        delay: Math.random() * 3,
      }}
    />
  );
}

const features = [
  {
    icon: Shield,
    num: "01",
    title: "Gig Passport",
    desc: "Immutable on-chain earnings record across every platform. One portable identity.",
    link: "/passport",
    size: "col-span-7",
    accent: "#F59E0B",
    tag: "Identity Layer",
  },
  {
    icon: Zap,
    num: "02",
    title: "Slump Shield",
    desc: "AI detects income slumps 7 days early. Peer risk pools activate instant payouts.",
    link: "/slump-shield",
    size: "col-span-5",
    accent: "#60A5FA",
    tag: "AI Protection",
  },
  {
    icon: Lock,
    num: "03",
    title: "ZK Benefits",
    desc: "Prove eligibility without revealing income. Zero-knowledge cryptography.",
    link: "/benefits",
    size: "col-span-5",
    accent: "#A78BFA",
    tag: "Privacy",
  },
  {
    icon: Award,
    num: "04",
    title: "NFT Badges",
    desc: "Soulbound achievement tokens. Non-transferable proof of your work history.",
    link: "/nft-badges",
    size: "col-span-7",
    accent: "#34D399",
    tag: "Web3 Identity",
  },
];

const stats = [
  { value: "23.5", suffix: "M", label: "Gig workers by 2030" },
  { value: "190", suffix: "M", label: "Currently unprotected" },
  { value: "1", suffix: "%", label: "Platform revenue share" },
  { value: "2026", suffix: "", label: "Policy activation" },
];

const fade = (d = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay: d, ease: [0.22, 1, 0.36, 1] },
});

export default function Landing() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const heroO = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const particles = Array.from({ length: 12 }, (_, i) => ({
    width: 3 + Math.random() * 5 + "px",
    height: 3 + Math.random() * 5 + "px",
    left: Math.random() * 100 + "%",
    top: Math.random() * 100 + "%",
  }));

  return (
    <div className="pt-14 overflow-hidden">
      {/* ══ HERO ══ */}
      <section
        ref={heroRef}
        className="relative min-h-[95vh] flex flex-col items-center justify-center px-5 text-center overflow-hidden"
      >
        <Spotlight />
        <div className="absolute inset-0 z-0">
          <Particles
            particleCount={300}
            particleSpread={8}
            speed={0.04}
            particleColors={["#ffffff"]}
            moveParticlesOnHover
            particleHoverFactor={1.2}
            alphaParticles={true}
            particleBaseSize={80}
            sizeRandomness={1}
            cameraDistance={22}
            disableRotation={false}
          />
        </div>

        {/* particles */}
        {particles.map((p, i) => (
          <Particle key={i} style={p} />
        ))}

        {/* deep ambient glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(245,158,11,0.09) 0%, transparent 65%)",
          }}
        />
        <div
          className="absolute bottom-0 left-1/4 w-[500px] h-[300px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, rgba(96,165,250,0.05) 0%, transparent 70%)",
          }}
        />

        <motion.div
          style={{ y: heroY, opacity: heroO }}
          className="relative z-10 max-w-4xl mx-auto"
        >
          {/* pill */}
          <motion.div {...fade(0.1)} className="mb-10 flex justify-center">
            <div className="pill">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              India Code on Social Security 2020 · Activating 2026
            </div>
          </motion.div>

          {/* headline */}
          <motion.h1
            {...fade(0.2)}
            className="display font-800 text-[clamp(44px,8vw,88px)] text-white mb-6"
            style={{ fontFamily: "Bricolage Grotesque" }}
          >
            Social security
            <br />
            <span className="shimmer-text">for India's gig workforce</span>
          </motion.h1>

          <motion.p
            {...fade(0.32)}
            className="text-lg text-zinc-400 max-w-xl mx-auto mb-10 leading-relaxed font-300"
          >
            Portable blockchain identity, AI income protection, and
            zero-knowledge benefit verification — built for{" "}
            <span className="text-zinc-200 font-500">
              23.5 million workers.
            </span>
          </motion.p>

          <motion.div
            {...fade(0.42)}
            className="flex flex-col sm:flex-row gap-3 justify-center mb-16"
          >
            <Link to="/dashboard" className="btn-primary">
              Launch App <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/passport" className="btn-secondary">
              Create Gig Passport
            </Link>
          </motion.div>

          {/* mini stats row */}
          <motion.div
            {...fade(0.52)}
            className="flex flex-wrap justify-center gap-8"
          >
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <div
                  className="display font-800 text-2xl text-white"
                  style={{ fontFamily: "Bricolage Grotesque" }}
                >
                  <Counter target={s.value} suffix={s.suffix} />
                </div>
                <div className="text-xs mono text-zinc-600 mt-0.5">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <div className="w-px h-10 bg-gradient-to-b from-transparent via-zinc-600 to-transparent animate-pulse" />
          <span className="text-xs mono text-zinc-700">scroll</span>
        </motion.div>

        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#08080A] to-transparent pointer-events-none" />
      </section>

      {/* ══ BENTO FEATURES ══ */}
      <section className="py-28 px-5">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <p className="mono text-xs text-zinc-600 mb-3">
              — Platform features
            </p>
            <h2
              className="display font-700 text-4xl md:text-5xl text-white"
              style={{ fontFamily: "Bricolage Grotesque" }}
            >
              Everything a gig worker needs
            </h2>
          </motion.div>

          {/* Bento grid */}
          <div className="grid grid-cols-12 gap-3">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                viewport={{ once: true }}
                className={`${f.size} col-span-12 md:${f.size}`}
              >
                <Link
                  to={f.link}
                  className="group block h-full min-h-[220px] relative overflow-hidden rounded-2xl p-7 border border-white/[0.06] bg-[#101013] card-lift"
                >
                  {/* hover spotlight */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: `radial-gradient(400px circle at 50% 0%, ${f.accent}10, transparent 70%)`,
                    }}
                  />

                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-start justify-between mb-6">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center border transition-all duration-300 group-hover:scale-110"
                        style={{
                          background: f.accent + "12",
                          borderColor: f.accent + "25",
                        }}
                      >
                        <f.icon
                          className="w-5 h-5 transition-colors"
                          style={{ color: f.accent }}
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className="px-2.5 py-1 rounded-full text-xs mono border"
                          style={{
                            color: f.accent,
                            borderColor: f.accent + "30",
                            background: f.accent + "0D",
                          }}
                        >
                          {f.tag}
                        </span>
                        <span className="text-xs mono text-zinc-700">
                          {f.num}
                        </span>
                      </div>
                    </div>

                    <div className="flex-1">
                      <h3
                        className="display font-700 text-xl text-white mb-3 group-hover:translate-x-0.5 transition-transform"
                        style={{
                          fontFamily: "Bricolage Grotesque",
                          letterSpacing: "-0.02em",
                        }}
                      >
                        {f.title}
                      </h3>
                      <p className="text-zinc-500 text-sm leading-relaxed">
                        {f.desc}
                      </p>
                    </div>

                    <div
                      className="flex items-center gap-2 mt-6 text-xs mono opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0"
                      style={{ color: f.accent }}
                    >
                      Explore <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* corner gradient */}
                  <div
                    className="absolute bottom-0 right-0 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none blur-3xl"
                    style={{ background: f.accent + "20" }}
                  />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ STATS BAND ══ */}
      <section className="py-0 px-5 mb-28">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl border border-white/[0.06] bg-[#101013]"
          >
            {/* ambient glow inside */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(600px circle at 50% 100%, rgba(245,158,11,0.05), transparent 70%)",
              }}
            />

            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-white/[0.04]">
              {stats.map((s, i) => (
                <div key={i} className="px-8 py-10 text-center relative group">
                  <div
                    className="display font-800 text-5xl text-white mb-2 group-hover:text-amber-400 transition-colors"
                    style={{
                      fontFamily: "Bricolage Grotesque",
                      letterSpacing: "-0.04em",
                    }}
                  >
                    <Counter target={s.value} />
                    <span className="text-amber-400">{s.suffix}</span>
                  </div>
                  <div className="text-xs mono text-zinc-600">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section className="px-5 pb-32">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl border border-amber-500/15 glow-amber"
            style={{
              background:
                "linear-gradient(135deg, #101013 0%, #141410 50%, #101013 100%)",
            }}
          >
            <div className="absolute inset-0 pointer-events-none dot-grid opacity-30" />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(500px circle at 50% 50%, rgba(245,158,11,0.06), transparent 70%)",
              }}
            />

            {/* floating badge */}
            <div className="absolute top-8 right-8 float">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-amber-400" />
              </div>
            </div>

            <div className="relative z-10 px-8 md:px-16 py-16 text-center">
              <div className="pill mx-auto mb-6 w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                Built for the future of work
              </div>
              <h2
                className="display font-800 text-4xl md:text-6xl text-white mb-5"
                style={{ fontFamily: "Bricolage Grotesque" }}
              >
                Gig workers deserve
                <br />
                real protection
              </h2>
              <p className="text-zinc-400 text-base max-w-lg mx-auto mb-8 leading-relaxed">
                GigSecure Chain brings EPF, ESI, and gratuity rights to India's
                23.5 million gig workers — on-chain, verifiable, and portable.
              </p>
              <Link to="/dashboard" className="btn-primary mx-auto">
                Get Started <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.05] px-5 py-7">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-lg bg-amber-500 flex items-center justify-center">
              <Shield className="w-3.5 h-3.5 text-zinc-950" />
            </div>
            <span
              className="text-sm text-zinc-500"
              style={{ fontFamily: "Bricolage Grotesque", fontWeight: 600 }}
            >
              GigSecureChain
            </span>
          </div>
          <p className="mono text-xs text-zinc-700">
            Built for India's gig workforce · 2025
          </p>
        </div>
      </footer>
    </div>
  );
}
