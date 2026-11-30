"use client";

import "leaflet/dist/leaflet.css";

import type { CircleMarker, Map as LeafletMap } from "leaflet";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import type { GuidaCategory } from "@/data/guida/places";
import { VENUE_SPORTS, type VenueSport } from "@/data/guida/venues";
import { cityAt, useArea } from "@/lib/guida/area";
import { AREA_COPY } from "@/lib/guida/area-copy";
import { GUIDA_COPY } from "@/lib/guida/copy";
import { SPORT_COPY } from "@/lib/guida/sport-copy";
import { shrinkPhoto, useUserPlaces } from "@/lib/guida/user-places";
import { useLocale } from "@/lib/i18n/locale";

import { A11yButtons } from "./A11yButtons";

const CATEGORIES: GuidaCategory[] = ["sport", "arte", "benessere"];

/** Alta de un lugar (versión simulada: se guarda en el dispositivo). */
export function AddPlaceView() {
  const { locale } = useLocale();
  const copy = AREA_COPY[locale];
  const [area] = useArea();
  const places = useUserPlaces();

  const [name, setName] = useState("");
  const [category, setCategory] = useState<GuidaCategory>("sport");
  const [sport, setSport] = useState<VenueSport>("calcio");
  const [address, setAddress] = useState("");
  const [description, setDescription] = useState("");
  const [photo, setPhoto] = useState<string | undefined>();
  const [point, setPoint] = useState<{ lat: number; lng: number } | null>(null);
  const [status, setStatus] = useState<"saved" | "missing" | "full" | "badPhoto" | "searching" | null>(null);

  const mapEl = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const markRef = useRef<CircleMarker | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  // Mapa para marcar el punto.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !mapEl.current || mapRef.current) return;
      const map = L.map(mapEl.current, { scrollWheelZoom: false }).setView([37.51, 15.08], 12);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);
      map.on("click", (e) => setPoint({ lat: e.latlng.lat, lng: e.latlng.lng }));
      mapRef.current = map;
    })();
    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
      markRef.current = null;
    };
  }, []);

  useEffect(() => {
    // Catania abre en la ciudad; otras zonas, en su centro.
    const center: [number, number] = area.name === "Catania" ? [37.51, 15.08] : [area.lat, area.lng];
    const t = window.setTimeout(() => mapRef.current?.setView(center, 12), 300);
    return () => window.clearTimeout(t);
  }, [area]);

  useEffect(() => {
    (async () => {
      const L = (await import("leaflet")).default;
      markRef.current?.remove();
      markRef.current = null;
      if (point && mapRef.current) {
        markRef.current = L.circleMarker([point.lat, point.lng], { radius: 11, color: "#fff", weight: 3, fillColor: "#c2410c", fillOpacity: 1 }).addTo(mapRef.current);
      }
    })();
  }, [point]);

  function locate() {
    navigator.geolocation?.getCurrentPosition(
      ({ coords }) => {
        setPoint({ lat: coords.latitude, lng: coords.longitude });
        mapRef.current?.setView([coords.latitude, coords.longitude], 15);
      },
      () => setStatus("missing"),
      { timeout: 10000 },
    );
  }

  async function onPhoto(file: File | undefined) {
    if (!file) return setPhoto(undefined);
    try {
      setPhoto(await shrinkPhoto(file));
      setStatus(null);
    } catch {
      setPhoto(undefined);
      setStatus("badPhoto");
    }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !point) return setStatus("missing");
    setStatus("searching");
    // La ciudad sale del punto marcado, no de la que se estaba mirando.
    let city = area.name;
    try {
      city = (await cityAt(point.lat, point.lng, locale)).name;
    } catch {
      /* sin conexión: se usa la ciudad elegida */
    }
    const ok = places.add({
      id: `u-${Date.now()}`,
      name: name.trim(),
      category,
      sport: category === "sport" ? sport : undefined,
      city,
      address: address.trim(),
      description: description.trim(),
      lat: point.lat,
      lng: point.lng,
      photo,
    });
    if (!ok) return setStatus("full");
    setName("");
    setAddress("");
    setDescription("");
    setPhoto(undefined);
    setPoint(null);
    if (fileRef.current) fileRef.current.value = "";
    setStatus("saved");
  }

  const input = "min-h-12 w-full rounded-lg border-2 border-green-600 bg-white px-3 text-lg font-semibold text-green-950";
  const label = "grid gap-1 text-base font-bold";

  return (
    <div className="mx-auto max-w-2xl px-4 pb-28 pt-6 sm:px-6">
      <div className="flex items-center justify-between gap-2">
        <Link href="/guida/mappa" className="inline-flex min-h-11 items-center text-sm font-bold text-heading underline">
          ← {copy.seeMap}
        </Link>
        <A11yButtons />
      </div>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-heading sm:text-4xl">{copy.addTitle}</h1>
      <div aria-hidden className="azulejo-strip mt-3" />
      <p className="mt-3 text-base text-foreground">{copy.intro}</p>

      <form onSubmit={submit} className="mt-4 grid gap-3 rounded-2xl border-2 border-green-700 bg-green-950 tile-card p-4 text-green-50 sm:p-6">
        <label className={label}>
          {copy.name}
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={70} className={input} />
        </label>
        <label className={label}>
          {copy.category}
          <select value={category} onChange={(e) => setCategory(e.target.value as GuidaCategory)} className={input}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {GUIDA_COPY[locale].categories[c]}
              </option>
            ))}
          </select>
        </label>
        {category === "sport" ? (
          <label className={label}>
            {copy.sport}
            <select value={sport} onChange={(e) => setSport(e.target.value as VenueSport)} className={input}>
              {VENUE_SPORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.emoji} {SPORT_COPY[locale].sports[s.id]}
                </option>
              ))}
            </select>
          </label>
        ) : null}
        <label className={label}>
          {copy.address}
          <input value={address} onChange={(e) => setAddress(e.target.value)} maxLength={100} className={input} />
        </label>
        <label className={label}>
          {copy.description}
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} maxLength={400} rows={3} className={`${input} py-2`} />
        </label>
        <label className={label}>
          {copy.photo}
          <input ref={fileRef} type="file" accept="image/*" onChange={(e) => onPhoto(e.target.files?.[0])} className="min-h-11 text-sm" />
          <span className="text-sm font-normal text-green-200">{copy.photoRights}</span>
        </label>
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} alt="" className="max-h-56 w-full rounded-lg object-cover" />
        ) : null}
        <div className="grid gap-1">
          <span className="text-base font-bold">{copy.position}</span>
          <span className="text-sm text-green-200">{copy.positionHint}</span>
          <div ref={mapEl} className="h-64 w-full overflow-hidden rounded-lg" role="application" aria-label={copy.position} dir="ltr" />
          <button type="button" onClick={locate} className="min-h-11 rounded-lg border-2 border-green-600 px-3 text-sm font-bold hover:border-lime-300">
            📍 {copy.myPosition}
          </button>
        </div>
        <button type="submit" disabled={status === "searching"} className="min-h-12 rounded-lg bg-lime-300 px-4 text-lg font-extrabold text-green-950 hover:brightness-110">
          {copy.save}
        </button>
        <p role="status" className="min-h-6 text-sm font-bold text-lime-300">
          {status ? copy[status] : null}
        </p>
      </form>

      {places.items.length > 0 ? (
        <section className="mt-5 rounded-2xl border-2 border-green-700 bg-green-950 tile-card p-4 text-green-50 sm:p-6">
          <h2 className="text-lg font-extrabold text-white">{copy.mine}</h2>
          <ul className="mt-2 grid gap-2">
            {places.items.map((p) => (
              <li key={p.id} className="flex items-center gap-3 rounded-lg bg-green-900 px-3 py-2">
                {p.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.photo} alt="" className="h-14 w-14 shrink-0 rounded object-cover" />
                ) : null}
                <span className="min-w-0 flex-1">
                  <strong className="block" dir="auto">{p.name}</strong>
                  <span className="block text-sm text-green-200">
                    {GUIDA_COPY[locale].categories[p.category]} · {p.city} · {copy.review}
                  </span>
                </span>
                <button type="button" onClick={() => places.remove(p.id)} className="min-h-11 rounded-lg border-2 border-green-600 px-3 text-sm font-bold hover:border-lime-300">
                  {copy.remove}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
