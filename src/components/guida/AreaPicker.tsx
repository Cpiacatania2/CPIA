"use client";

import Link from "next/link";
import { useState } from "react";

import { CATANIA, cityAt, isCatania, searchCity, type Area } from "@/lib/guida/area";
import { AREA_COPY } from "@/lib/guida/area-copy";
import { useLocale } from "@/lib/i18n/locale";

/** Elegir la ciudad: por nombre, por ubicación del dispositivo o volver a Catania. */
export function AreaPicker({ area, onChange }: { area: Area; onChange: (a: Area) => void }) {
  const { locale } = useLocale();
  const copy = AREA_COPY[locale];
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"searching" | "notFound" | "noPosition" | null>(null);

  async function search(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    setStatus("searching");
    try {
      const found = await searchCity(query.trim(), locale);
      if (!found) return setStatus("notFound");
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
        try {
          onChange(await cityAt(coords.latitude, coords.longitude, locale));
          setStatus(null);
        } catch {
          setStatus("noPosition");
        }
      },
      () => setStatus("noPosition"),
      { timeout: 10000 },
    );
  }

  const button = "min-h-11 rounded-lg border-2 border-green-950 px-3 text-sm font-extrabold text-green-950 hover:bg-green-950 hover:text-lime-300";

  return (
    <section className="mt-3 rounded-2xl border-2 border-green-950/20 bg-[#fffdf6] p-3 text-green-950 sm:p-4">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="me-auto text-lg font-extrabold">
          📍 {copy.city}: <span dir="auto">{area.name}</span>
        </h2>
        <button type="button" className={button} onClick={locate}>
          {copy.myPosition}
        </button>
        {area.name !== CATANIA.name ? (
          <button type="button" className={button} onClick={() => onChange(CATANIA)}>
            ↺ {CATANIA.name}
          </button>
        ) : null}
        <Link href="/guida/aggiungi" className="inline-flex min-h-11 items-center rounded-lg bg-green-950 px-3 text-sm font-extrabold text-lime-300 hover:brightness-125">
          + {copy.add}
        </Link>
      </div>
      <form onSubmit={search} className="mt-2 flex gap-2">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label={copy.searchLabel}
          placeholder={copy.searchLabel}
          maxLength={60}
          className="min-h-11 min-w-0 flex-1 rounded-lg border-2 border-green-950/30 bg-white px-3 font-semibold"
        />
        <button type="submit" className={button}>
          {copy.search}
        </button>
      </form>
      <p role="status" className="mt-1 text-xs font-semibold">
        {status ? copy[status] : copy.osm}
      </p>
    </section>
  );
}
