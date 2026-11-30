"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, Pause, Play } from "lucide-react";

type Step = { at: number; caption: string };
type Demo = {
  id: string;
  label: string;
  title: string;
  blurb: string;
  href: string;
  cta: string;
  video: string;
  poster: string;
  description: string;
  steps: Step[];
};

const DEMOS: Demo[] = [
  {
    id: "ehub",
    label: "E-Hub",
    title: "Shop local storefronts",
    blurb: "Browse catalogs from businesses across Trinidad and Tobago, filter by category, and open a product to compare price, stock and delivery options.",
    href: "https://ourlime.com/ehub",
    cta: "Open E-Hub",
    video: "/ourlime/demo-ehub.mp4",
    poster: "/ourlime/demo-ehub-poster.webp",
    description: "Ourlime E-Hub reel: scrolling from the storefronts home to the catalog, clicking the Electronics filter, then opening the Wireless Bluetooth Headphones product page.",
    steps: [
      { at: 0, caption: "Browse products from local storefronts" },
      { at: 6.2, caption: "Filter the catalog to Electronics" },
      { at: 10.1, caption: "Open a product to see price and stock" },
    ],
  },
  {
    id: "market",
    label: "Market",
    title: "A marketplace with checks built in",
    blurb: "Buy from approved, identity-verified sellers or apply to sell yourself. The Market also has welfare-first pet adoption listings and couriers for deliveries.",
    href: "https://ourlime.com/market",
    cta: "Open Market",
    video: "/ourlime/demo-market.mp4",
    poster: "/ourlime/demo-market-poster.webp",
    description: "Ourlime Market reel: scrolling the four ways to connect, clicking Find a Pet to Adopt, then opening the Submit a pet for adoption form.",
    steps: [
      { at: 0, caption: "Four ways to connect: shop, sell, adopt, deliver" },
      { at: 5.4, caption: "Open welfare-first Pets for Adoption" },
      { at: 9.8, caption: "Submit a pet: every listing is reviewed first" },
    ],
  },
  {
    id: "elearning",
    label: "E-Learning",
    title: "Lime's Academy",
    blurb: "Students follow their learning dashboard, work through lessons and complete course work. Instructors create a course, upload files, then review and publish it.",
    href: "https://ourlime.com/eLearning",
    cta: "Open E-Learning",
    video: "/ourlime/demo-elearning.mp4",
    poster: "/ourlime/demo-elearning-poster.webp",
    description: "Ourlime E-Learning walkthrough: a student's learning dashboard, working on a lesson and completing course work, then an instructor creating a course, uploading files, and reviewing and publishing it.",
    steps: [
      { at: 0, caption: "Student: my learning dashboard" },
      { at: 5, caption: "Student: working on a lesson" },
      { at: 10, caption: "Student: completing course work" },
      { at: 15, caption: "Instructor: course basics" },
      { at: 20, caption: "Instructor: upload course files" },
      { at: 25, caption: "Instructor: review and publish" },
    ],
  },
  {
    id: "eprojects",
    label: "E-Projects",
    title: "Plan projects together",
    blurb: "Create a project in a guided setup: name it, pick dates and a colour, add tasks and invite team members. Then track progress from the project dashboard.",
    href: "https://ourlime.com/projectManagement",
    cta: "Open E-Projects",
    video: "/ourlime/demo-eprojects.mp4",
    poster: "/ourlime/demo-eprojects-poster.webp",
    description: "Ourlime E-Projects walkthrough: the Create project wizard with details, dates, colour, tasks and team members, then the project dashboard and the Your projects list.",
    steps: [
      { at: 0, caption: "Start a project: name, dates and colour" },
      { at: 10, caption: "Add tasks and invite team members" },
      { at: 20.5, caption: "Track progress on the project dashboard" },
      { at: 26, caption: "Open tasks and project details" },
    ],
  },
  {
    id: "register",
    label: "Sign up",
    title: "Join in a few minutes",
    blurb: "A guided sign-up takes two to three minutes. Choose a student or regular account, create your profile, and accept the safety and privacy policies.",
    href: "https://ourlime.com/register",
    cta: "Create an account",
    video: "/ourlime/demo-register.mp4",
    poster: "/ourlime/demo-register-poster.webp",
    description: "Ourlime sign-up reel: clicking Get Started, choosing Regular User and Continue, then the empty Create Your Profile form.",
    steps: [
      { at: 0, caption: "Welcome: about 2 to 3 minutes to set up" },
      { at: 3.6, caption: "Step 1: pick a student or regular account" },
      { at: 8.2, caption: "Create your profile and accept the policies" },
    ],
  },
];

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const iconBtn = `grid size-10 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-white/20 ${focusRing}`;

export default function OurlimeDemoPlayer() {
  const [demoIdx, setDemoIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [wantPlay, setWantPlay] = useState(true);
  const [visible, setVisible] = useState(false);
  const [ratio, setRatio] = useState("4 / 3");
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const demo = DEMOS[demoIdx];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setWantPlay(false);
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Play only while requested and on screen.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (wantPlay && visible) v.play().catch(() => setWantPlay(false));
    else v.pause();
  }, [wantPlay, visible, demoIdx]);

  const selectDemo = useCallback((i: number) => {
    setDemoIdx(i);
    setStepIdx(0);
    setProgress(0);
  }, []);

  const onTimeUpdate = () => {
    const v = videoRef.current;
    if (!v) return;
    let s = 0;
    demo.steps.forEach((st, i) => {
      if (v.currentTime >= st.at - 0.05) s = i;
    });
    setStepIdx(s);
    if (v.duration) setProgress(v.currentTime / v.duration);
  };

  const onEnded = () => {
    if (wantPlay) selectDemo((demoIdx + 1) % DEMOS.length);
  };

  const seekStep = (i: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = demo.steps[i].at;
    setStepIdx(i);
  };

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    let n = -1;
    if (e.key === "ArrowRight") n = (i + 1) % DEMOS.length;
    if (e.key === "ArrowLeft") n = (i - 1 + DEMOS.length) % DEMOS.length;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = DEMOS.length - 1;
    if (n < 0) return;
    e.preventDefault();
    selectDemo(n);
    tabRefs.current[n]?.focus();
  };

  return (
    <div ref={rootRef} className="bg-navy px-6 pb-8 text-white sm:px-10 sm:pb-10 lg:px-12 lg:pb-12">
      <div role="tablist" aria-label="Ourlime feature demos" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {DEMOS.map((d, i) => (
          <button
            key={d.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            id={`ourlime-tab-${d.id}`}
            role="tab"
            type="button"
            aria-selected={i === demoIdx}
            aria-controls="ourlime-demo-panel"
            tabIndex={i === demoIdx ? 0 : -1}
            onClick={() => selectDemo(i)}
            onKeyDown={(e) => onTabKey(e, i)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-extrabold transition-colors ${focusRing} ${
              i === demoIdx ? "bg-lime text-white shadow-glow-lime" : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            {d.label}
          </button>
        ))}
      </div>

      <div
        key={demo.id}
        id="ourlime-demo-panel"
        role="tabpanel"
        aria-labelledby={`ourlime-tab-${demo.id}`}
        className="limey-swap mt-6 grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:gap-12"
      >
        <div className="lg:order-first">
          <h3 className="text-[clamp(1.6rem,3vw,2.3rem)]">{demo.title}</h3>
          <p className="mt-3 leading-relaxed text-on-blue">{demo.blurb}</p>
          <ol className="mt-5 space-y-2" aria-label={`${demo.label} demo chapters`}>
            {demo.steps.map((s, i) => (
              <li key={s.caption}>
                <button
                  type="button"
                  onClick={() => seekStep(i)}
                  aria-current={i === stepIdx ? "step" : undefined}
                  className={`flex w-full items-start gap-3 rounded-xl px-3 py-2 text-left text-sm transition-colors ${focusRing} ${
                    i === stepIdx ? "bg-white/10 font-bold text-white" : "text-on-blue hover:bg-white/5"
                  }`}
                >
                  <span className={`grid size-6 shrink-0 place-items-center rounded-full text-xs font-extrabold ${i === stepIdx ? "bg-lime text-white" : "bg-white/15"}`}>
                    {i + 1}
                  </span>
                  {s.caption}
                </button>
              </li>
            ))}
          </ol>
          <a
            href={demo.href}
            className={`mt-6 inline-flex items-center gap-1.5 rounded-full limey-squeeze bg-lime px-5 py-2.5 font-extrabold text-white shadow-glow-lime transition-colors hover:bg-lime-deep ${focusRing} focus-visible:outline-offset-4`}
          >
            {demo.cta}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <figure className="order-first min-w-0 lg:order-last">
          <div className="overflow-hidden rounded-2xl border border-white/20 bg-navy-deep shadow-card">
            <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-white/25" />
              <span className="size-2.5 rounded-full bg-white/25" />
              <span className="size-2.5 rounded-full bg-white/25" />
              <span className="ml-2 truncate rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-on-blue">
                {demo.href.replace("https://", "")}
              </span>
            </div>
            <video
              key={demo.id}
              ref={videoRef}
              src={demo.video}
              poster={demo.poster}
              muted
              playsInline
              preload="metadata"
              onTimeUpdate={onTimeUpdate}
              onEnded={onEnded}
              onLoadedMetadata={(e) => {
                const v = e.currentTarget;
                if (v.videoWidth && v.videoHeight) setRatio(`${v.videoWidth} / ${v.videoHeight}`);
              }}
              aria-label={demo.description}
              style={{ aspectRatio: ratio }}
              className="block max-h-[78vh] w-full bg-navy-deep object-contain"
            />
          </div>

          <div className="mt-3 flex items-center gap-3">
            <button type="button" onClick={() => setWantPlay((p) => !p)} aria-label={wantPlay ? "Pause demo video" : "Play demo video"} className={iconBtn}>
              {wantPlay ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
            </button>
            <button
              type="button"
              onClick={() => {
                const v = videoRef.current;
                if (v?.requestFullscreen) v.requestFullscreen().catch(() => {});
              }}
              aria-label="View demo video fullscreen"
              className={iconBtn}
            >
              <Maximize2 size={18} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => selectDemo((demoIdx - 1 + DEMOS.length) % DEMOS.length)} aria-label="Previous demo" className={iconBtn}>
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => selectDemo((demoIdx + 1) % DEMOS.length)} aria-label="Next demo" className={iconBtn}>
              <ChevronRight size={18} aria-hidden="true" />
            </button>
            <div className="flex min-w-0 flex-1 gap-1" aria-hidden="true">
              {DEMOS.map((d, di) => (
                <span key={d.id} className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/20">
                  <span
                    className="absolute inset-y-0 left-0 rounded-full bg-lime-light"
                    style={{ width: di < demoIdx ? "100%" : di === demoIdx ? `${progress * 100}%` : "0%" }}
                  />
                </span>
              ))}
            </div>
          </div>
          <figcaption className="mt-2 text-xs font-semibold text-on-blue">
            <span aria-live={wantPlay ? "off" : "polite"}>{`${demo.label}: ${demo.steps[stepIdx].caption}`}</span>
            <span className="block opacity-80">Real Ourlime screens and clicks, captured and animated. Account details and member names hidden.</span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
