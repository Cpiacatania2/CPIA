import type { HomeCopy } from "@/lib/guida/home-copy";
import { withBasePath } from "@/lib/routing/base-path";

const DIR = "/guida/presentazione";

/** Video del proyecto (vertical en celular, horizontal en pantallas anchas) y la presentación en PDF. */
export function PresentationSection({ copy }: { copy: HomeCopy["presentation"] }) {
  const videos = [
    { id: "verticale", className: "mx-auto aspect-[9/16] max-h-[75vh] max-w-full sm:hidden" },
    { id: "orizzontale", className: "hidden aspect-video w-full sm:block" },
  ];
  return (
    <section id="progetto" aria-labelledby="progetto-h" className="mt-6 scroll-mt-4 rounded-2xl border-2 border-green-700 bg-green-950 tile-card p-4 text-green-50 sm:p-6">
      <h2 id="progetto-h" className="flex items-center gap-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
        <span aria-hidden className="text-4xl">🎬</span>
        {copy.title}
      </h2>
      <p className="mt-3 text-base leading-relaxed text-green-50 sm:text-lg">{copy.text}</p>
      {videos.map((v) => (
        <video
          key={v.id}
          controls
          playsInline
          preload="none"
          poster={withBasePath(`${DIR}/poster-${v.id}.jpg`)}
          src={withBasePath(`${DIR}/video-${v.id}.mp4`)}
          aria-label={copy.title}
          className={`mt-4 rounded-xl bg-black ${v.className}`}
        />
      ))}
      <a
        href={withBasePath(`${DIR}/presentazione.pdf`)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 flex min-h-12 items-center justify-center rounded-lg bg-lime-300 px-4 text-center text-base font-extrabold text-green-950 hover:brightness-110"
      >
        📄 {copy.pdf} ↗
      </a>
    </section>
  );
}
