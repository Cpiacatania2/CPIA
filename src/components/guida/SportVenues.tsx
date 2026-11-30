"use client";

import Link from "next/link";

import { VENUE_SPORTS, type Venue, type VenueSport } from "@/data/guida/venues";
import { AREA_COPY } from "@/lib/guida/area-copy";
import { SPORT_COPY } from "@/lib/guida/sport-copy";
import { useLocale } from "@/lib/i18n/locale";

type Props = {
  kind: VenueSport | "all";
  onKind: (k: VenueSport | "all") => void;
  venues: Venue[];
  /** Hay lugares de "otro deporte" en la ciudad: recién ahí aparece ese filtro. */
  hasOther: boolean;
};

/** Lista de lugares deportivos del mapa, con filtro por deporte y la opción de organizar. */
export function SportVenues({ kind, onKind, venues, hasOther }: Props) {
  const { locale } = useLocale();
  const copy = SPORT_COPY[locale];
  const chip = (active: boolean) =>
    `min-h-11 rounded-lg border-2 px-2 text-sm font-bold leading-tight ${
      active ? "border-lime-300 bg-lime-300 text-green-950" : "border-green-600 bg-green-900 text-green-50 hover:border-lime-300"
    }`;
  const sports = VENUE_SPORTS.filter((s) => s.id !== "altro" || hasOther);
  const organizeFor = kind === "all" ? sports : sports.filter((s) => s.id === kind);

  return (
    <>
      <h2 className="font-display text-xl font-extrabold text-white">{copy.where}</h2>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label={copy.where}>
        <button type="button" className={chip(kind === "all")} aria-pressed={kind === "all"} onClick={() => onKind("all")}>
          {copy.all}
        </button>
        {sports.map((s) => (
          <button key={s.id} type="button" className={chip(kind === s.id)} aria-pressed={kind === s.id} onClick={() => onKind(s.id)}>
            <span aria-hidden>{s.emoji} </span>
            {copy.sports[s.id]}
          </button>
        ))}
      </div>

      {venues.length > 0 ? (
        <>
          <p className="mt-3 text-sm font-bold text-lime-300">{copy.pick}</p>
          <ul className="mt-2 grid gap-2">
            {venues.map((v) => (
              <li key={v.id}>
                <Link
                  href={`/guida/sport/?luogo=${v.id}`}
                  className="flex min-h-12 items-center gap-3 rounded-lg border-2 border-green-600 bg-green-900 px-3 py-2 text-green-50 hover:border-lime-300"
                >
                  <span aria-hidden className="text-2xl">{VENUE_SPORTS.find((s) => s.id === v.sport)?.emoji}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold">{v.name}</span>
                    <span className="block text-xs text-green-200" dir="ltr">{v.address}</span>
                    {v.userAdded ? (
                      <span className="mt-0.5 inline-block rounded bg-amber-200 px-1.5 text-xs font-semibold text-amber-950">{AREA_COPY[locale].review}</span>
                    ) : null}
                  </span>
                  <span aria-hidden className="font-extrabold text-lime-300">→</span>
                </Link>
              </li>
            ))}
          </ul>
          {venues.some((v) => !v.userAdded) ? <p className="mt-2 text-xs text-green-200">{copy.check}</p> : null}
        </>
      ) : (
        <p className="mt-3 text-base font-bold" role="status">{copy.empty}</p>
      )}

      <div className="mt-4 rounded-lg border-2 border-dashed border-lime-300/70 p-3">
        <p className="text-sm font-bold">{copy.organizeQ}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {organizeFor.map((s) => (
            <Link
              key={s.id}
              href={`/guida/sport/?organizza=${s.id}`}
              className="inline-flex min-h-11 items-center rounded-lg bg-lime-300 px-3 text-sm font-extrabold text-green-950 hover:brightness-110"
            >
              {s.emoji} {copy.organize}: {copy.sports[s.id]}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
