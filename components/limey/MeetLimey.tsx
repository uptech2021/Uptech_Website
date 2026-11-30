import Image, { type StaticImageData } from "next/image";
import hello from "@/public/ourlime/brand/sticker-hello.webp";
import thinking from "@/public/ourlime/brand/sticker-thinking.webp";
import dancing from "@/public/ourlime/brand/sticker-dancing.webp";
import limey from "@/public/ourlime/brand/limey.webp";
import { LimeSlice } from "@/components/limey/Limey";

const pillars: { title: string; text: string; img: StaticImageData; alt: string; tint: string }[] = [
  { title: "Connect", text: "Join communities, share posts and videos, and ask questions with polls.", img: hello, alt: "Limey waving hello", tint: "bg-[#fffdf2]" },
  { title: "Shop local", text: "Buy from Trini storefronts on E-Hub and verified sellers on the Market.", img: limey, alt: "Limey holding a heart shield, for safe shopping", tint: "bg-lime-wash" },
  { title: "Learn", text: "Take Lime's Academy courses and plan work together with E-Projects.", img: thinking, alt: "Limey thinking", tint: "bg-[#f3efff]" },
  { title: "Play", text: "Test your island knowledge with Trini GeoGuesser, with more games coming.", img: dancing, alt: "Limey dancing", tint: "bg-[#f1ecff]" },
];

export default function MeetLimey() {
  return (
    <section aria-labelledby="meet-limey-heading" className="relative overflow-hidden bg-white py-16 sm:py-24">
      <LimeSlice size={120} className="limey-spin pointer-events-none absolute -left-10 top-10 opacity-15" />
      <LimeSlice size={80} className="limey-spin pointer-events-none absolute -right-6 bottom-12 opacity-15" style={{ animationDirection: "reverse" }} />
      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-7">
        <div className="reveal mx-auto max-w-[640px] text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-lime-wash px-4 py-1.5 text-[.8rem] font-extrabold uppercase tracking-[.14em] text-lime-deep">
            <LimeSlice size={18} /> Meet Limey
          </span>
          <h2 id="meet-limey-heading" className="mt-4 text-[clamp(1.9rem,3.4vw,3rem)] text-ink">
            Everything you need to <span className="text-lime-deep">lime</span>, online.
          </h2>
          <p className="mt-4 text-[1.075rem] leading-relaxed text-ink-soft">
            In Trinidad and Tobago, a lime means hanging out with your people. UpTech built Ourlime so that lime can happen anywhere: talk, buy, learn and play, all with friends.
          </p>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <li key={p.title} className="reveal limey-pop-in" style={{ animationDelay: `${i * 90}ms` }}>
              <div className="limey-squeeze group flex h-full flex-col rounded-[28px] border-2 border-lime-light/40 bg-white p-5 shadow-[0_18px_40px_-28px_rgba(4,120,87,.6)] hover:border-lime">
                <div className={`grid aspect-square place-items-center overflow-hidden rounded-[22px] ${p.tint}`}>
                  <Image src={p.img} alt={p.alt} sizes="(min-width: 1024px) 240px, (min-width: 640px) 45vw, 90vw" className="h-[82%] w-auto object-contain transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-110" />
                </div>
                <h3 className="mt-5 text-[1.3rem] text-ink">{p.title}</h3>
                <p className="mt-1.5 text-[.96rem] leading-relaxed text-ink-soft">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <svg className="absolute bottom-0 left-0 block h-10 w-full" viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,40 L0,22 C200,0 420,0 720,18 C1020,36 1240,30 1440,10 L1440,40 Z" fill="#ecfdf5" />
      </svg>
    </section>
  );
}
