"use client";

import { useEffect, useRef, useState } from "react";

import { useLocale, type Locale } from "@/lib/i18n/locale";
import { withBasePath } from "@/lib/routing/base-path";

const COPY: Record<Locale, { play: string; stop: string; label: string }> = {
  it: { play: "Ascolta", stop: "Ferma", label: "Ascolta la presentazione" },
  es: { play: "Escuchá", stop: "Parar", label: "Escuchar la presentación (en italiano)" },
  en: { play: "Listen", stop: "Stop", label: "Listen to the introduction (in Italian)" },
  fr: { play: "Écouter", stop: "Arrêter", label: "Écouter la présentation (en italien)" },
  ar: { play: "استمع", stop: "إيقاف", label: "استمع إلى التقديم (بالإيطالية)" },
  ro: { play: "Ascultă", stop: "Oprește", label: "Ascultă prezentarea (în italiană)" },
  ru: { play: "Слушать", stop: "Стоп", label: "Послушать презентацию (на итальянском)" },
  uk: { play: "Слухати", stop: "Стоп", label: "Послухати презентацію (італійською)" },
};

/** Parlante junto al logo: reproduce el audio de presentación. El archivo se carga recién al tocar. */
export function IntroAudioButton() {
  const { locale } = useLocale();
  const copy = COPY[locale];
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => () => audioRef.current?.pause(), []);

  function toggle() {
    if (!audioRef.current) {
      const a = new Audio(withBasePath("/guida/audio/presentazione.m4a"));
      a.onended = a.onpause = a.onerror = () => setPlaying(false);
      audioRef.current = a;
    }
    const a = audioRef.current;
    if (playing) {
      a.pause();
      a.currentTime = 0;
    } else {
      a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? copy.stop : copy.label}
      title={copy.label}
      className="group ms-auto flex shrink-0 flex-col items-center gap-1 text-xs font-extrabold text-[#0f4c6e] sm:text-sm"
    >
      <span className="relative grid h-12 w-12 place-items-center rounded-full bg-[#c2410c] text-white shadow-md transition group-hover:brightness-110 sm:h-16 sm:w-16">
        {playing ? <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#c2410c] opacity-30 motion-reduce:animate-none" /> : null}
        <svg aria-hidden viewBox="0 0 24 24" className="relative h-6 w-6 sm:h-8 sm:w-8" fill="currentColor" strokeLinejoin="round">
          {playing ? (
            <rect x="6" y="6" width="12" height="12" rx="2" />
          ) : (
            <>
              <path d="M11 5 6.5 9H3v6h3.5L11 19Z" fill="currentColor" />
              <path d="M15 9a4.2 4.2 0 0 1 0 6M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </>
          )}
        </svg>
      </span>
      <span>{playing ? copy.stop : copy.play}</span>
    </button>
  );
}
