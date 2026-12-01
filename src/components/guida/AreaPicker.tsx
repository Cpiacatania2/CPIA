"use client";

import Link from "next/link";
import { useState } from "react";

import { CATANIA, cityAt, isCatania, searchCity, type Area } from "@/lib/guida/area";
import { AREA_COPY } from "@/lib/guida/area-copy";
import { useLocale } from "@/lib/i18n/locale";

type Props = {
  area: Area;
  onChange: (a: Area) => void;
  /** Punto exacto de la persona, para marcarlo en el mapa (no sale del dispositivo). */
  onPosition: (p: { lat: number; lng: number } | null) => void;
};

/** Elegir la ciudad: por nombre, por ubicación del dispositivo o volver a Catania. */
export function AreaPicker({ area, onChange, onPosition }: Props) {
  const { locale } = useLocale();
  const copy = AREA_COPY[locale];
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"searching" | "found" | "notFound" | "noPosition" | null>(null);

  async function search(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    setStatus("searching");
    try {
      const found = await searchCity(query.trim(), locale);
      if (!found) return setStatus("notFound");
      onPosition(null);
      onChange(isCatania(found) ? CATANIA : found);
      setQuery("");
      setStatus(null);
    } catch {
      setStatus("notFound");
    }
  }

  function locate() {
    if (!navigator.geolocation) return setStatus("noPosition");
    setStatus("searching");
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        const here = { lat: coords.latitude, lng: coords.longitude };
        try {
          onChange(await cityAt(here.lat, here.lng, locale));
        } catch {
          // Sin nombre de ciudad igual se puede mostrar el punto en el mapa.
        }
        onPosition(here);
        setStatus("found");
      },
      () => setStatus("noPosition"),
      { timeout: 10000 },
    );
  }

  const button = "min-h-12 rounded-lg border-2 border-green-950 px-4 text-sm font-extrabold text-green-950 hover:bg-green-950 hover:text-lime-300";
  const tone =
    status === "found"
      ? "bg-green-100 text-green-950"
      : status === "notFound" || status === "noPosition"
        ? "bg-amber-200 text-amber-950"
        : "";

  return (
    <section className="mt-3 rounded-2xl border-4 border-lime-300 bg-[#fffdf6] p-3 text-green-950 shadow-[var(--shadow-card)] sm:p-4">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="me-auto text-xl font-extrabold sm:text-2xl">
          📍 {copy.city}: <span dir="auto">{area.name}</span>
        </h2>
        {area.name !== CATANIA.name ? (
          <button
            type="button"
            className={button}
            onClick={() => {
              onPosition(null);
              onChange(CATANIA);
              setStatus(null);
            }}
          >
            ↺ {CATANIA.name}
          </button>
        ) : null}
        <Link href="/guida/aggiungi" className={`${button} inline-flex items-center`}>
          + {copy.add}
        </Link>
      </div>
      <div className="mt-3 grid gap-2 md:grid-cols-[auto_1fr]">
        <button
          type="button"
          onClick={locate}
          disabled={status === "searching"}
          className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-green-950 px-5 text-base font-extrabold text-lime-300 hover:brightness-125 disabled:opacity-70"
        >
          <span aria-hidden>🎯</span>
          {copy.myPosition}
        </button>
        <form onSubmit={search} className="flex gap-2">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={copy.searchLabel}
            placeholder={copy.searchLabel}
            maxLength={60}
            className="min-h-12 min-w-0 flex-1 rounded-lg border-2 border-green-950/40 bg-white px-3 font-semibold"
          />
          <button type="submit" className={button}>
            🔍 {copy.search}
          </button>
        </form>
      </div>
      <p role="status" className={`mt-2 rounded-lg text-sm font-bold ${tone ? `px-3 py-2 ${tone}` : ""}`}>
        {status ? copy[status] : null}
      </p>
      <p className="text-xs font-semibold">{copy.osm}</p>
    </section>
  );
}
