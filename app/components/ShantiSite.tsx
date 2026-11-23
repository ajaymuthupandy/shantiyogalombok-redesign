"use client";

import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ReactNode, useEffect, useRef, useState } from "react";

const WHATSAPP = "https://wa.me/6287787997273";
const nav = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Experiences", "#experiences"],
  ["Wellness", "#wellness"],
  ["Training", "#training"],
];

const experiences = [
  {
    name: "Private yoga",
    image: "/images/private-yoga.webp",
    alt: "Private yoga practice at Shanti Yoga Lombok",
    text: "A session shaped around your body, your pace and your space.",
    detail: "One-to-one or small-group yoga at your villa, hotel or chosen venue in Lombok.",
  },
  {
    name: "Cacao & events",
    image: "/images/cacao-event.webp",
    alt: "Cacao ceremony and community event with Shanti Yoga Lombok",
    text: "Thoughtful gatherings for connection, reflection and celebration.",
    detail: "Cacao journeys, pop-up gatherings and tailored wellness sessions for special events.",
  },
  {
    name: "Private retreats",
    image: "/images/retreat.webp",
    alt: "A private retreat experience in Lombok",
    text: "A flexible retreat experience designed for you or your group.",
    detail: "Combine yoga, meditation, Reiki and sound healing into a personal Lombok retreat.",
  },
];

const wellnessJourneys = [
  {
    tab: "Reiki journey",
    title: "Reiki & sound, in quiet harmony.",
    copy: "Gentle energy work and grounding sound vibrations help quiet the mind and ease tension.",
    image: "/images/wellness-room.webp",
    alt: "Shanti's private Reiki and sound healing room in Lombok",
    points: ["Private and unhurried", "Tailored to your intention", "By appointment only"],
  },
  {
    tab: "Sound journey",
    title: "Let sound bring you back to centre.",
    copy: "Crystal bowls, Tibetan singing bowls and gongs create an immersive journey into deep rest.",
    image: "/images/private-sound.webp",
    alt: "Krisna Dewi guiding a private sound journey",
    points: ["Crystal and Tibetan bowls", "Private or small groups", "At your chosen space"],
  },
];

const trainingFormats = [
  {
    tab: "Group training",
    title: "Learn the art of sound.",
    copy: "An intimate, practical sound-healing training for beginners and yoga teachers.",
    points: ["Practical exercises and guidance", "Certificate, lunch and tea break", "Limited to four participants"],
    price: "Early bird Rp2,700,000",
    note: "Regular price Rp3,000,000",
  },
  {
    tab: "Private 1:1",
    title: "Your own sound coaching.",
    copy: "Personal guidance to reduce stress, reconnect with yourself or deepen your understanding of sound.",
    points: ["Suitable for beginners and teachers", "Tailored to your intentions", "Flexible scheduling"],
    price: "Available by appointment",
    note: "Arrange your preferred time on WhatsApp",
  },
];

const reviews = [
  {
    quote: "Everything she did with the different kinds of instruments was just magical.",
    name: "Maximilian Kocher",
  },
  {
    quote: "Fue una experiencia súper sanadora y pura, con mucha delicadeza.",
    name: "Aloma Freixedes i Repiso",
  },
  {
    quote: "By far my favourite yoga classes in Lombok.",
    name: "Google review",
  },
];

function Arrow() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" /></svg>;
}

function Sprig({ className = "" }: { className?: string }) {
  return (
    <svg className={`sprig ${className}`} viewBox="0 0 100 140" aria-hidden="true">
      <path className="sprig-stem" d="M16 134C39 108 55 67 79 10" />
      <g className="sprig-leaves">
        <path d="M69 42C49 36 52 14 80 4c7 19 3 33-11 38Z" />
        <path d="M52 67C30 67 23 49 29 31c21 5 31 18 23 36Z" />
        <path d="M59 83c-5-23 10-37 30-38 1 21-9 36-30 38Z" />
        <path d="M37 105C15 104 9 87 15 70c20 5 29 18 22 35Z" />
        <path d="M42 119c-1-20 14-31 32-29-3 19-14 29-32 29Z" />
      </g>
      <path className="sprig-veins" d="M69 42 78 12M52 67 31 38M59 83 82 51M37 105 18 77M42 119 67 96" />
    </svg>
  );
}

function OrganicRing({ className = "" }: { className?: string }) {
  return (
    <svg className={`organic-ring ${className}`} viewBox="0 0 400 500" preserveAspectRatio="none" aria-hidden="true">
      <path d="M205 17C318 5 385 108 388 244c4 145-61 243-181 239C80 478 9 383 15 245 21 110 95 27 205 17Z" />
      <path d="M211 26C315 20 376 115 378 246c2 133-55 224-168 226" />
    </svg>
  );
}

function LandscapeContours() {
  return (
    <svg className="sound-waves hero-waves" viewBox="0 0 800 120" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5, 6, 7].map((line) => (
        <path key={line} d={`M0 ${62 + line * 7}C110 ${12 + line * 7} 198 ${105 + line * 3} 338 ${61 + line * 7}S588 ${13 + line * 7} 800 ${67 + line * 7}`} />
      ))}
    </svg>
  );
}

function BowlIllustration() {
  return (
    <svg className="hero-bowl" viewBox="0 0 420 210" aria-hidden="true">
      <defs>
        <linearGradient id="bowl-gold" x1="0" x2="1"><stop stopColor="#76522e" /><stop offset="0.28" stopColor="#c7a365" /><stop offset="0.55" stopColor="#e0c181" /><stop offset="0.8" stopColor="#a37c43" /><stop offset="1" stopColor="#664326" /></linearGradient>
        <linearGradient id="bowl-rim" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#ead49a" /><stop offset="1" stopColor="#80603a" /></linearGradient>
        <linearGradient id="vine-green" x1="0" x2="1"><stop stopColor="#425c32" /><stop offset="1" stopColor="#879467" /></linearGradient>
      </defs>
      <ellipse cx="139" cy="181" rx="126" ry="22" fill="#d8cbb6" />
      <ellipse cx="139" cy="181" rx="116" ry="17" fill="none" stroke="#a9916c" strokeWidth="1" />
      <path d="M30 181c58-13 156-13 220 0M41 188c64-12 139-11 197 0" fill="none" stroke="#b9a27e" strokeWidth="1" />
      <g transform="rotate(-39 72 66)"><rect x="63" y="4" width="17" height="119" rx="8" fill="#8b6543" /><rect x="67" y="8" width="4" height="108" rx="2" fill="#c5a47b" /></g>
      <path d="M53 84c5 59 35 86 91 86s87-29 92-86Z" fill="url(#bowl-gold)" stroke="#81603a" strokeWidth="1.4" />
      <ellipse cx="145" cy="84" rx="92" ry="25" fill="url(#bowl-rim)" stroke="#8a683f" strokeWidth="1.3" />
      <ellipse cx="145" cy="84" rx="79" ry="17" fill="#5f472f" />
      <path d="M70 91c12 20 131 24 151-1M75 111c33 17 107 18 139 0M84 132c34 14 89 14 121-1" fill="none" stroke="#e3c886" strokeOpacity="0.48" strokeWidth="1" />
      <path d="M91 105c9 8 14 8 22 0m11 13c9 8 14 8 22 0m12-10c9 8 14 8 22 0m-75 33c9 8 14 8 22 0m14 3c9 8 14 8 22 0" fill="none" stroke="#6f5130" strokeOpacity="0.55" strokeWidth="1" />
      <path d="M207 179c52 12 64-37 105-20s65 18 103-7" fill="none" stroke="#627849" strokeWidth="3" strokeLinecap="round" />
      <g fill="url(#vine-green)">
        <path d="M238 174c-20-3-25-17-20-30 18 1 28 11 20 30Z" /><path d="M251 169c2-20 16-26 30-22-1 17-11 26-30 22Z" />
        <path d="M277 158c-17-8-17-22-9-32 16 6 21 17 9 32Z" /><path d="M294 158c5-19 20-21 32-14-5 16-16 22-32 14Z" />
        <path d="M319 165c-14-12-10-26 1-33 13 9 15 21-1 33Z" /><path d="M340 174c8-18 23-16 33-6-8 14-20 17-33 6Z" />
        <path d="M366 174c-10-14-4-27 8-30 10 11 9 22-8 30Z" /><path d="M386 166c7-16 20-17 30-9-6 13-16 18-30 9Z" />
      </g>
      <g transform="translate(217 161)">
        <ellipse cx="0" cy="-15" rx="9" ry="17" fill="#fffdf7" stroke="#ddd4c2" /><ellipse cx="0" cy="-15" rx="9" ry="17" fill="#fffdf7" stroke="#ddd4c2" transform="rotate(60)" /><ellipse cx="0" cy="-15" rx="9" ry="17" fill="#fffdf7" stroke="#ddd4c2" transform="rotate(120)" /><ellipse cx="0" cy="-15" rx="9" ry="17" fill="#fffdf7" stroke="#ddd4c2" transform="rotate(180)" /><ellipse cx="0" cy="-15" rx="9" ry="17" fill="#fffdf7" stroke="#ddd4c2" transform="rotate(240)" /><ellipse cx="0" cy="-15" rx="9" ry="17" fill="#fffdf7" stroke="#ddd4c2" transform="rotate(300)" />
        <circle r="8" fill="#e9c450" /><circle r="3" fill="#c79b32" />
      </g>
    </svg>
  );
}

function SoundWaves({ className = "" }: { className?: string }) {
  return (
    <svg className={`sound-waves ${className}`} viewBox="0 0 320 80" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((line) => (
        <path key={line} d={`M0 ${28 + line * 6}C55 ${-2 + line * 6} 93 ${58 + line * 2} 157 ${28 + line * 6}S262 ${2 + line * 6} 320 ${28 + line * 6}`} />
      ))}
    </svg>
  );
}

function NoteIcon({ type }: { type: "lotus" | "group" | "calendar" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {type === "lotus" && <><path d="M12 20c-2.8-3.5-3.4-7.4 0-12 3.4 4.6 2.8 8.5 0 12Z" /><path d="M11 20C6 19 3 15.8 2 11c4.8-.5 8 2.4 9 9Zm2 0c5-1 8-4.2 9-9-4.8-.5-8 2.4-9 9Z" /></>}
      {type === "group" && <><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2" /><path d="M3 20c.4-4 2.4-6 6-6s5.6 2 6 6M15 14c3.5-.8 5.5 1 6 4" /></>}
      {type === "calendar" && <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18" /></>}
    </svg>
  );
}

function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 22 });
  const sy = useSpring(y, { stiffness: 180, damping: 22 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-5, 5]);

  return (
    <motion.div
      ref={ref}
      className={`tilt ${className}`}
      style={reduced ? undefined : { rotateX, rotateY, transformPerspective: 1200 }}
      onPointerMove={(event) => {
        if (reduced || event.pointerType === "touch" || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        x.set((event.clientX - rect.left) / rect.width - 0.5);
        y.set((event.clientY - rect.top) / rect.height - 0.5);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.div>
  );
}

function ScrollScene({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const rotateX = useTransform(progress, [0, 0.5, 1], [7, 0, -7]);
  const rotateY = useTransform(progress, [0, 0.5, 1], [1.5, 0, -1.5]);
  const scale = useTransform(progress, [0, 0.5, 1], [0.99, 1, 0.99]);

  return (
    <motion.div
      ref={ref}
      className={`scene-3d ${className}`}
      style={reduced ? undefined : { rotateX, rotateY, scale, transformPerspective: 1400, transformOrigin: "center center" }}
    >
      {children}
    </motion.div>
  );
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <span className={`brand ${footer ? "brand-footer" : ""}`}>
      <Image src="/images/shanti-logo.png" alt="Shanti Holistic Wellness Lombok" width={571} height={710} priority />
      {!footer && <span className="brand-words"><strong>Shanti</strong><span>Holistic Wellness Lombok</span></span>}
    </span>
  );
}

export default function ShantiSite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [activeExperience, setActiveExperience] = useState(0);
  const [activeWellness, setActiveWellness] = useState(0);
  const [activeTraining, setActiveTraining] = useState(0);
  const [activeReview, setActiveReview] = useState(0);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const pageProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });
  const wellness = wellnessJourneys[activeWellness];
  const training = trainingFormats[activeTraining];
  const review = reviews[activeReview];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActiveSection(entry.target.id)),
      { rootMargin: "-35% 0px -55% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    gsap.registerPlugin(ScrollTrigger);
    let active = true;
    const refresh = () => { if (active) ScrollTrigger.refresh(); };
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        gsap.fromTo(element, { opacity: 0, y: 18 }, {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });
      gsap.utils.toArray<SVGElement>(".sprig, .organic-ring, .sound-waves, .hero-bowl").forEach((element) => {
        const opacity = Number(getComputedStyle(element).opacity);
        gsap.fromTo(element, { opacity: 0 }, {
          opacity,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 92%", once: true },
        });
      });
    });
    document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);
    refresh();
    return () => {
      active = false;
      window.removeEventListener("load", refresh);
      context.revert();
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => setActiveReview((current) => (current + 1) % reviews.length), 6500);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  return (
    <>
      <header className="site-header">
        <a href="#home" className="logo-link" aria-label="Shanti home" onClick={() => setMenuOpen(false)}><Logo /></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(([label, href]) => (
            <a key={href} href={href} className={activeSection === href.slice(1) ? "active" : ""}>{label}</a>
          ))}
        </nav>
        <a className="header-book" href="#contact">Book a session <Arrow /></a>
        <button className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
        <AnimatePresence>
          {menuOpen && (
            <motion.nav className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
              {[...nav, ["Contact", "#contact"]].map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
            </motion.nav>
          )}
        </AnimatePresence>
        <motion.div className="scroll-progress" style={{ scaleX: pageProgress }} aria-hidden="true" />
      </header>

      <main>
        <section id="home" className="frame hero" aria-labelledby="hero-title">
          <Sprig className="hero-sprig" />
          <Sprig className="hero-shadow-sprig" />
          <Sprig className="hero-shadow-sprig hero-shadow-center" />
          <OrganicRing className="hero-sun-ring" />
          <BowlIllustration />
          <LandscapeContours />
          <div className="hero-copy">
            <motion.h1 id="hero-title" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
              Return to your<br /><em>natural rhythm.</em>
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.6 }}>
              Private yoga, Reiki and sound journeys in Lombok, brought to your space.
            </motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
              <a className="button button-dark" href={WHATSAPP} target="_blank" rel="noreferrer">Book a private session <Arrow /></a>
              <a className="text-link" href="#experiences">Explore experiences <Arrow /></a>
            </motion.div>
            <div className="hero-notes">
              <span><NoteIcon type="lotus" />Private sessions</span>
              <span><NoteIcon type="group" />Small groups</span>
              <span><NoteIcon type="calendar" />Special events</span>
            </div>
          </div>
          <ScrollScene className="hero-scene">
            <OrganicRing className="hero-organic-ring" />
            <Tilt className="hero-visual">
              <Image src="/images/yoga-shala.webp" alt="The light-filled Shanti yoga shala in Lombok" fill priority unoptimized sizes="(max-width: 800px) 100vw, 52vw" />
            </Tilt>
          </ScrollScene>
        </section>

        <section id="about" className="frame about" aria-labelledby="about-title">
          <Sprig className="section-sprig about-sprig" />
          <OrganicRing className="section-organic-ring about-ring" />
          <ScrollScene className="about-portrait">
            <Image src="/images/krisna-dewi.webp" alt="Krisna Dewi, founder and teacher at Shanti Holistic Wellness Lombok" fill unoptimized sizes="(max-width: 800px) 100vw, 36vw" />
          </ScrollScene>
          <Reveal className="about-copy">
            <h2 id="about-title">A more personal<br />way to practise.</h2>
            <p>Shanti is a freelance yoga and holistic wellness practice created for personal, flexible experiences in your own space or a shared community setting.</p>
            <div className="teacher"><h3>Krisna Dewi</h3><p>Yoga teacher, Reiki practitioner and sound healer.</p></div>
            <div className="practice-tags"><span>Yoga</span><span>Reiki</span><span>Sound healing</span></div>
          </Reveal>
          <Reveal className="about-quote">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div className="review-slide" key={activeReview} initial={{ opacity: 0, rotateY: -10, x: 12 }} animate={{ opacity: 1, rotateY: 0, x: 0 }} exit={{ opacity: 0, rotateY: 10, x: -12 }} transition={{ duration: 0.35 }}>
                <blockquote>“{review.quote}”</blockquote>
                <p>{review.name}</p>
              </motion.div>
            </AnimatePresence>
            <div className="quote-controls">
              <button aria-label="Previous review" onClick={() => setActiveReview((activeReview - 1 + reviews.length) % reviews.length)}><Arrow /></button>
              <button aria-label="Next review" onClick={() => setActiveReview((activeReview + 1) % reviews.length)}><Arrow /></button>
            </div>
          </Reveal>
        </section>

        <section id="experiences" className="frame experiences" aria-labelledby="experiences-title">
          <SoundWaves className="section-waves experiences-waves" />
          <Reveal className="section-heading">
            <h2 id="experiences-title">Made for your moment.</h2>
            <p>Choose a starting point. Every experience can be tailored to you.</p>
          </Reveal>
          <ScrollScene className="experience-grid">
            {experiences.map((item, index) => (
              <Reveal key={item.name} className="experience-item">
                <Tilt className="experience-tilt">
                  <button className={`experience-card ${activeExperience === index ? "selected" : ""}`} onClick={() => setActiveExperience(index)} aria-pressed={activeExperience === index}>
                    <span className="experience-image"><Image src={item.image} alt={item.alt} fill unoptimized sizes="(max-width: 800px) 100vw, 31vw" /></span>
                    <span className="experience-card-copy"><strong>{item.name}</strong><span>{item.text}</span><span className="card-link">View session <Arrow /></span></span>
                  </button>
                </Tilt>
              </Reveal>
            ))}
          </ScrollScene>
          <div className="experience-detail" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.p key={activeExperience} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>{experiences[activeExperience].detail}</motion.p>
            </AnimatePresence>
            <a href={WHATSAPP} target="_blank" rel="noreferrer">Ask about this session <Arrow /></a>
          </div>
        </section>

        <section id="wellness" className="frame wellness" aria-labelledby="wellness-title">
          <SoundWaves className="section-waves wellness-waves" />
          <ScrollScene className="wellness-visual">
            <AnimatePresence mode="wait">
              <motion.div key={wellness.image} className="wellness-image" initial={{ opacity: 0, rotateY: -8, scale: 0.98 }} animate={{ opacity: 1, rotateY: 0, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                <Image src={wellness.image} alt={wellness.alt} fill unoptimized sizes="(max-width: 800px) 100vw, 50vw" />
              </motion.div>
            </AnimatePresence>
          </ScrollScene>
          <Reveal className="wellness-copy">
            <h2 id="wellness-title">{wellness.title}</h2>
            <div className="tabs" role="tablist" aria-label="Wellness journeys">
              {wellnessJourneys.map((item, index) => <button key={item.tab} role="tab" aria-selected={activeWellness === index} onClick={() => setActiveWellness(index)}>{item.tab}</button>)}
            </div>
            <p>{wellness.copy}</p>
            <ul>{wellness.points.map((point) => <li key={point}>{point}</li>)}</ul>
            <a className="button button-light" href={WHATSAPP} target="_blank" rel="noreferrer">Reserve your journey <Arrow /></a>
          </Reveal>
        </section>

        <section id="training" className="frame training" aria-labelledby="training-title">
          <Sprig className="section-sprig training-sprig" />
          <OrganicRing className="section-organic-ring training-ring" />
          <Reveal className="training-copy">
            <AnimatePresence mode="wait">
              <motion.div key={training.tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                <h2 id="training-title">{training.title}</h2>
                <div className="tabs" role="tablist" aria-label="Training formats">
                  {trainingFormats.map((item, index) => <button key={item.tab} role="tab" aria-selected={activeTraining === index} onClick={() => setActiveTraining(index)}>{item.tab}</button>)}
                </div>
                <p>{training.copy}</p>
                <ul>{training.points.map((point) => <li key={point}>{point}</li>)}</ul>
                <div className="training-price"><strong>{training.price}</strong><span>{training.note}</span></div>
              </motion.div>
            </AnimatePresence>
            <a className="button button-dark" href={WHATSAPP} target="_blank" rel="noreferrer">Reserve your place <Arrow /></a>
          </Reveal>
          <ScrollScene className="training-scene">
            <Tilt className="training-visual">
              <Image src="/images/sound-healing.webp" alt="Sound healing training with singing bowls in Lombok" fill unoptimized sizes="(max-width: 800px) 100vw, 50vw" />
            </Tilt>
          </ScrollScene>
        </section>

        <section id="contact" className="contact" aria-labelledby="contact-title">
          <SoundWaves className="section-waves contact-waves" />
          <ScrollScene className="contact-image"><Image src="/images/retreat.webp" alt="A peaceful wellness retreat in Lombok" fill unoptimized sizes="(max-width: 800px) 100vw, 55vw" /></ScrollScene>
          <Reveal className="contact-copy">
            <h2 id="contact-title">Your space.<br /><em>Your practice.</em></h2>
            <p>Tell us what you need and where you are in Lombok. We’ll arrange your private session on WhatsApp.</p>
            <a className="button button-dark" href={WHATSAPP} target="_blank" rel="noreferrer">Chat with Shanti <Arrow /></a>
            <span className="contact-number">+62 877 8799 7273</span>
          </Reveal>
        </section>
      </main>

      <footer className="site-footer">
        <a href="#home" aria-label="Back to home"><Logo footer /></a>
        <nav aria-label="Footer navigation"><a href="#about">About</a><a href="#experiences">Experiences</a><a href="#wellness">Wellness</a><a href="#training">Training</a></nav>
        <div className="footer-contact"><a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp us <Arrow /></a><span>Kuta, Lombok</span></div>
        <p className="copyright">© {new Date().getFullYear()} Shanti Holistic Wellness</p>
      </footer>
    </>
  );
}
