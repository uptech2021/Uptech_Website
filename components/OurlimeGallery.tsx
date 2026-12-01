import Image from "next/image";
import { LimeSlice } from "@/components/limey/Limey";

const shots = [
  { src: "/ourlime/gallery/ehub-1.webp", alt: "E-Hub home: find products from businesses across Trinidad and Tobago", label: "E-Hub storefronts" },
  { src: "/ourlime/gallery/geo.webp", alt: "Trini GeoGuesser difficulty picker", label: "Trini GeoGuesser" },
  { src: "/ourlime/gallery/market-2.webp", alt: "Pets for Adoption in the Ourlime Market", label: "Pets for Adoption" },
  { src: "/ourlime/gallery/elearning-3.webp", alt: "Math for CSEC course page in Lime's Academy", label: "Lime's Academy courses" },
  { src: "/ourlime/gallery/ehub-3.webp", alt: "Wireless Bluetooth Headphones product page on E-Hub", label: "Product pages" },
  { src: "/ourlime/gallery/register-1.webp", alt: "Welcome to Ourlime sign-up screen", label: "Free sign-up" },
];

export default function OurlimeGallery() {
  return (
    <section aria-labelledby="ourlime-gallery-heading" className="relative overflow-hidden bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-7">
        <div className="reveal flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-lime-wash px-4 py-1.5 text-[.8rem] font-extrabold uppercase tracking-[.14em] text-lime-deep">
              <LimeSlice size={18} /> Ourlime in action
            </span>
            <h2 id="ourlime-gallery-heading" className="mt-4 text-[clamp(1.9rem,3.4vw,3rem)] text-ink">Real screens from the Ourlime app</h2>
          </div>
          <a href="https://ourlime.com/register" className="limey-squeeze limey-shine inline-flex rounded-full bg-lime px-6 py-3 font-extrabold text-white shadow-glow-lime hover:bg-lime-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-deep">
            Try it free
          </a>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shots.map((s, i) => (
            <li key={s.src} className="reveal limey-pop-in" style={{ animationDelay: `${(i % 3) * 90}ms` }}>
              <figure className="group h-full overflow-hidden rounded-[24px] border-2 border-lime-light/40 bg-white shadow-[0_24px_50px_-32px_rgba(4,120,87,.55)] transition-colors hover:border-lime">
                <div className="relative overflow-hidden">
                  <Image
                    src={s.src}
                    alt={s.alt}
                    width={1600}
                    height={1200}
                    unoptimized
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                    className="block aspect-[4/3] h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex items-center gap-2 border-t border-lime-light/30 px-4 py-3 text-sm font-bold text-ink">
                  <span className="size-2 rounded-full bg-lime" aria-hidden="true" /> {s.label}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
