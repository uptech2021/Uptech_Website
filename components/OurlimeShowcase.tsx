import Image from "next/image";
import { ArrowUpRight, MapPinned, Puzzle } from "lucide-react";
import ourlimeLogo from "@/public/ourlime/logo.png";
import geoCapture from "@/public/ourlime/capture-geoguesser.webp";
import gamesCapture from "@/public/ourlime/capture-games.webp";
import wordleCapture from "@/public/ourlime/capture-wordle.webp";
import OurlimeDemoPlayer from "@/components/OurlimeDemoPlayer";

const linkClass =
  "mt-5 inline-flex items-center gap-1.5 rounded-full font-extrabold text-brand-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700";

function Capture({ src, alt, caption, sizes }: { src: typeof geoCapture; alt: string; caption: string; sizes: string }) {
  return (
    <figure className="limey-squeeze overflow-hidden rounded-2xl border-2 border-lime-light/40 bg-white shadow-card hover:border-lime">
      <Image src={src} alt={alt} sizes={sizes} className="h-auto w-full" />
      <figcaption className="border-t border-line px-4 py-2.5 text-xs font-semibold text-ink-soft">{caption}</figcaption>
    </figure>
  );
}

export default function OurlimeShowcase() {
  return (
    <section id="ourlime" aria-labelledby="ourlime-heading" className="relative scroll-mt-24 bg-lime-wash py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-7">
        <div className="reveal overflow-hidden rounded-[32px] border-2 border-lime-light/50 bg-mist shadow-[0_40px_80px_-40px_rgba(4,120,87,.55)]">
          {/* Intro */}
          <div className="flex flex-col gap-6 bg-navy px-6 pt-8 pb-8 text-white sm:px-10 sm:pt-10 lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:pt-12">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white p-1.5">
                  <Image src={ourlimeLogo} alt="" className="h-full w-full object-contain" sizes="28px" />
                </span>
                <p className="text-sm font-extrabold tracking-[.12em] text-lime-zest uppercase">Built by UpTech</p>
              </div>
              <h2 id="ourlime-heading" className="text-[clamp(2.5rem,5vw,4.4rem)]">Meet Ourlime</h2>
              <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-on-blue">
                A community network made in Trinidad and Tobago, with local shopping, a verified marketplace, online courses and home-grown games. Take a tour below.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href="https://ourlime.com/"
                className="inline-flex rounded-full border-2 border-lime-zest px-6 py-2.5 font-extrabold text-lime-zest transition-colors hover:bg-lime-zest hover:text-navy limey-squeeze focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                Explore Ourlime
              </a>
            </div>
          </div>

          {/* Demo walkthroughs */}
          <OurlimeDemoPlayer />

          {/* Vertical teaser */}
          <article aria-labelledby="ourlime-teaser" className="reveal grid items-center gap-8 border-b border-line bg-white p-6 sm:p-10 lg:grid-cols-[1fr_auto] lg:gap-14 lg:p-12">
            <div>
              <p className="text-sm font-extrabold tracking-[.12em] text-lime-deep uppercase">Watch in 20 seconds</p>
              <h3 id="ourlime-teaser" className="mt-3 text-[clamp(1.6rem,3vw,2.3rem)] text-ink">Plan a project with your team</h3>
              <p className="mt-4 max-w-[46ch] leading-relaxed text-ink-soft">
                Pick a starting point, name it, and Ourlime adds the milestones and tasks for you. One tap and your team can get to work.
              </p>
              <a href="https://ourlime.com/projectManagement" className="limey-squeeze limey-shine mt-6 inline-flex rounded-full bg-lime px-6 py-3 font-extrabold text-white shadow-glow-lime hover:bg-lime-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-deep">
                Try E-Projects free
              </a>
            </div>
            <figure className="mx-auto w-[min(300px,80vw)] overflow-hidden rounded-[34px] border-[6px] border-navy bg-navy shadow-card-lg">
              <video controlsList="nodownload nofullscreen noremoteplayback" disablePictureInPicture
                controls
                muted
                playsInline
                preload="none"
                poster="/ourlime/teaser-eprojects-vertical-poster.webp"
                className="block aspect-[9/16] w-full bg-navy object-cover"
                aria-label="Ourlime E-Projects teaser: pick a starting point, name your project, get starter tasks, create it, and see it ready"
              >
                <source src="/ourlime/teaser-eprojects-vertical.mp4" type="video/mp4" />
              </video>
            </figure>
          </article>

          {/* Games */}
          <article aria-labelledby="ourlime-games" className="reveal grid gap-8 p-6 sm:p-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-12 lg:p-12">
            <div>
              <p className="text-sm font-extrabold tracking-[.12em] text-brand-700 uppercase">Games with local flavour</p>
              <h3 id="ourlime-games" className="mt-3 text-[clamp(1.6rem,3vw,2.3rem)] text-ink">Games made for Trinidad and Tobago</h3>
              <dl className="mt-5 space-y-4 text-ink-soft">
                <div>
                  <dt className="flex items-center gap-2 font-extrabold text-ink">
                    <MapPinned size={18} className="text-brand-700" aria-hidden="true" /> Trini GeoGuesser
                  </dt>
                  <dd className="mt-1 leading-relaxed">
                    Look at clues about famous local spots, drop a pin on the map, and see how close you got. Easy, Medium and Hard modes, plus a leaderboard.
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-2 font-extrabold text-ink">
                    <Puzzle size={18} className="text-brand-700" aria-hidden="true" /> Trini Wordle{" "}
                    <span className="rounded-full bg-accent/30 px-2 py-0.5 text-xs font-bold text-ink">Coming soon</span>
                  </dt>
                  <dd className="mt-1 leading-relaxed">&ldquo;Crack de lime&rdquo;: guess the five-letter word in six tries. It&rsquo;s available to try as a preview.</dd>
                </div>
              </dl>
              <div className="flex flex-wrap gap-x-6">
                <a href="https://ourlime.com/games" className={linkClass}>
                  See all games <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a href="https://ourlime.com/triniGeoGuesser" className={linkClass}>
                  Play GeoGuesser <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="grid items-start gap-4 sm:grid-cols-2">
              <Capture src={gamesCapture} alt="Ourlime's Games page listing Trini Wordle and Trini GeoGuesser" caption="Games page · screenshot" sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 100vw" />
              <Capture src={geoCapture} alt="Trini GeoGuesser start screen with Easy, Medium and Hard difficulty options" caption="Trini GeoGuesser · screenshot" sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 100vw" />
              <div className="sm:col-span-2 mx-auto w-full max-w-[340px]">
                <Capture src={wordleCapture} alt="Trini Wordle game board with on-screen keyboard" caption="Trini Wordle · coming soon · screenshot" sizes="(min-width: 1024px) 660px, 100vw" />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
