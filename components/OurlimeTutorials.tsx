import { PlayCircle } from "lucide-react";

// Full-length walkthroughs hosted on this site.
const videoTutorials = [
  {
    title: "E-Learning: take and create a course",
    desc: "Follow a student through the learning dashboard and lessons, then see an instructor create, upload and publish a course.",
    src: "/ourlime/tutorial-elearning.mp4",
    poster: "/ourlime/demo-elearning-poster.webp",
  },
  {
    title: "E-Projects: start and manage a project",
    desc: "Create a project step by step: name, dates, colour, tasks and team. Then track it from the project dashboard.",
    src: "/ourlime/tutorial-eprojects.mp4",
    poster: "/ourlime/demo-eprojects-poster.webp",
  },
];

// Add each tutorial's YouTube link to `url` once it is published; until then it shows as "Coming soon".
const tutorials: { title: string; desc: string; url?: string }[] = [
  { title: "How to use E-Hub", desc: "Browse local storefronts, filter products and contact a seller." },
  { title: "How to use Lime's Market", desc: "Shop verified sellers, adopt a pet and find a courier." },
  { title: "How to upload a video on Limes", desc: "Post a short video for your followers and communities." },
  { title: "How to create a poll", desc: "Ask your community a question and see the results." },
  { title: "How to join and post in a community", desc: "Find people who share your interests and start talking." },
  { title: "How to play Trini GeoGuesser", desc: "Pick a mode, read the clues and drop your pin." },
];

export default function OurlimeTutorials() {
  return (
    <section id="tutorials" aria-labelledby="tutorials-heading" className="scroll-mt-24 bg-mist border-t border-line py-14 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-7">
        <p className="text-xs uppercase tracking-[.16em] font-extrabold text-brand-700">Ourlime tutorials</p>
        <h2 id="tutorials-heading" className="mt-2 text-[clamp(1.8rem,3vw,2.6rem)]">Learn how to use Ourlime</h2>
        <p className="mt-3 max-w-2xl text-ink-soft leading-relaxed">
          Short step-by-step videos for every Ourlime feature. All tutorials are also on our{" "}
          <a href="https://www.youtube.com/@uptechincorp" target="_blank" rel="noreferrer" className="font-bold text-brand-700 underline underline-offset-4">YouTube channel</a>.
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {videoTutorials.map((v) => (
            <figure key={v.src} className="overflow-hidden rounded-card border-2 border-lime-light/40 bg-white shadow-card">
              <video controls playsInline preload="none" poster={v.poster} className="block aspect-video w-full bg-navy-deep object-contain" aria-label={v.title}>
                <source src={v.src} type="video/mp4" />
              </video>
              <figcaption className="p-5">
                <h3 className="text-[1.15rem] text-ink">{v.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{v.desc}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <h3 className="mt-12 text-[1.3rem] text-ink">More tutorials on the way</h3>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tutorials.map((t) => (
            <li key={t.title} className="flex flex-col rounded-card border border-line bg-white p-5">
              <PlayCircle size={26} className="text-brand-700" aria-hidden="true" />
              <h3 className="mt-3 text-[1.05rem] text-ink">{t.title}</h3>
              <p className="mt-1.5 flex-1 text-sm text-ink-soft">{t.desc}</p>
              {t.url ? (
                <a href={t.url} target="_blank" rel="noreferrer" className="mt-4 font-extrabold text-brand-700 hover:underline">Watch on YouTube</a>
              ) : (
                <span className="mt-4 self-start rounded-full bg-accent/30 px-3 py-1 text-xs font-bold text-ink">Coming soon</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
