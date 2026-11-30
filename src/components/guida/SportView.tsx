"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { VENUES, VENUE_SPORTS } from "@/data/guida/venues";
import { SPORT_COPY } from "@/lib/guida/sport-copy";
import { toVenue, useUserPlaces } from "@/lib/guida/user-places";
import { useLocale } from "@/lib/i18n/locale";

import { A11yButtons } from "./A11yButtons";

const STORAGE_KEY = "guida-sport-signups-v2";

type Signup = { id: string; title: string; name: string; contact: string; extra: string };

function readSignups(): Signup[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const v = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(v) ? (v as Signup[]) : [];
  } catch {
    return [];
  }
}

function writeSignups(list: Signup[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    /* sin almacenamiento: el estado en pantalla igual funciona */
  }
}

/** Formulario de inscripción: a un lugar (`?luogo=id`) o para organizar un partido (`?organizza=deporte`). */
export function SportView() {
  const { locale } = useLocale();
  const copy = SPORT_COPY[locale];
  const params = useSearchParams();
  const userPlaces = useUserPlaces();
  const venue = [...VENUES, ...userPlaces.items.map(toVenue)].find((v) => v.id === params.get("luogo")) ?? null;
  const organize = VENUE_SPORTS.find((s) => s.id === params.get("organizza")) ?? null;
  const sport = VENUE_SPORTS.find((s) => s.id === (venue?.sport ?? organize?.id)) ?? null;
  const title = venue ? venue.name : organize ? `${copy.organizeTitle} ${copy.sports[organize.id]}` : null;

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [zone, setZone] = useState("");
  const [when, setWhen] = useState("");
  const [status, setStatus] = useState<"saved" | "missing" | null>(null);
  const [signups, setSignups] = useState<Signup[]>([]);

  useEffect(() => {
    setSignups(readSignups());
  }, []);

  function save(list: Signup[]) {
    setSignups(list);
    writeSignups(list);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !name.trim() || !contact.trim()) {
      setStatus("missing");
      return;
    }
    const extra = organize ? [zone.trim(), when.trim()].filter(Boolean).join(" · ") : "";
    save([{ id: String(Date.now()), title, name: name.trim(), contact: contact.trim(), extra }, ...signups]);
    setName("");
    setContact("");
    setZone("");
    setWhen("");
    setStatus("saved");
  }

  const field = (label: string, value: string, set: (v: string) => void, autoComplete = "off") => (
    <label className="grid gap-1 text-base font-bold">
      {label}
      <input
        value={value}
        onChange={(e) => set(e.target.value)}
        autoComplete={autoComplete}
        maxLength={80}
        className="min-h-12 rounded-lg border-2 border-green-600 bg-white px-3 text-lg font-semibold text-green-950"
      />
    </label>
  );

  return (
    <div className="mx-auto max-w-2xl px-4 pb-28 pt-6 sm:px-6">
      <div className="flex items-center justify-between gap-2">
        <Link href="/guida/mappa#sport" className="inline-flex min-h-11 items-center text-sm font-bold text-heading underline">
          ← {copy.where}
        </Link>
        <A11yButtons />
      </div>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-heading sm:text-4xl">{copy.title}</h1>
      <div aria-hidden className="azulejo-strip mt-3" />

      {title && sport ? (
        <section aria-labelledby="iscrizione" className="mt-5 rounded-2xl border-2 border-green-700 bg-green-950 tile-card p-4 text-green-50 sm:p-6">
          {venue ? <p className="text-base font-bold text-lime-300">{copy.signupAt}</p> : null}
          <h2 id="iscrizione" className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            <span aria-hidden>{sport.emoji} </span>
            {title}
          </h2>
          {venue ? (
            <p className="mt-1 text-base text-green-100">
              {copy.sports[venue.sport]} · <span dir="ltr">{venue.address}</span>{" "}
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${venue.lat},${venue.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-lime-300 underline"
              >
                ➜ Google Maps
              </a>
            </p>
          ) : null}

          {venue?.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={venue.photo} alt="" className="mt-3 max-h-64 w-full rounded-lg object-cover" />
          ) : null}

          <form onSubmit={submit} className="mt-4 grid gap-3">
            {field(copy.name, name, setName, "name")}
            {field(copy.contact, contact, setContact, "email")}
            {organize ? field(copy.zone, zone, setZone) : null}
            {organize ? field(copy.when, when, setWhen) : null}
            <button type="submit" className="min-h-12 rounded-lg bg-lime-300 px-4 text-lg font-extrabold text-green-950 hover:brightness-110">
              {venue ? copy.submit : copy.publish}
            </button>
          </form>
          <p role="status" className="mt-2 min-h-6 text-sm font-bold text-lime-300">
            {status ? copy[status] : null}
          </p>
          <p className="text-sm text-green-200">{copy.note}</p>
        </section>
      ) : (
        <p className="mt-5 text-lg text-foreground">{copy.choose}</p>
      )}

      {signups.length > 0 ? (
        <section className="mt-5 rounded-2xl border-2 border-green-700 bg-green-950 tile-card p-4 text-green-50 sm:p-6">
          <h2 className="text-lg font-extrabold text-white">{copy.listTitle}</h2>
          <ul className="mt-2 grid gap-2">
            {signups.map((x) => (
              <li key={x.id} className="flex items-center gap-3 rounded-lg bg-green-900 px-3 py-2">
                <span className="min-w-0 flex-1 text-base">
                  <strong className="block">{x.title}</strong>
                  <span className="block break-words text-green-200">
                    {[x.name, x.contact, x.extra].filter(Boolean).join(" · ")}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => save(signups.filter((s) => s.id !== x.id))}
                  className="min-h-11 rounded-lg border-2 border-green-600 px-3 text-sm font-bold hover:border-lime-300"
                >
                  {copy.remove}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <Link
        href="/guida/mappa#sport"
        className="mt-6 flex min-h-12 items-center justify-center rounded-lg border-2 border-green-950 px-4 text-base font-extrabold text-heading hover:bg-green-950 hover:text-lime-300"
      >
        🗺️ {copy.toMap} →
      </Link>
    </div>
  );
}
