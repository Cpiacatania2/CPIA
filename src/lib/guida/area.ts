"use client";

import { useEffect, useState } from "react";

/** Zona que se está mirando: una ciudad y sus alrededores. */
export type Area = { name: string; lat: number; lng: number };

export const CATANIA: Area = { name: "Catania", lat: 37.62, lng: 15.05 };
/** Radio en km: con Catania entran Paternò, Giarre y el Etna. */
export const AREA_RADIUS_KM = 45;

const KEY = "guida-area";
const EVENT = "guida-area-change";

export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const rad = Math.PI / 180;
  const h =
    Math.sin(((b.lat - a.lat) * rad) / 2) ** 2 +
    Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(((b.lng - a.lng) * rad) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

export const inArea = (area: Area, p: { lat: number; lng: number }) => distanceKm(area, p) <= AREA_RADIUS_KM;
export const isCatania = (area: Area) => distanceKm(area, CATANIA) <= AREA_RADIUS_KM;

function readArea(): Area {
  try {
    const v = JSON.parse(window.localStorage.getItem(KEY) ?? "null") as Area | null;
    return v && typeof v.lat === "number" && typeof v.lng === "number" && v.name ? v : CATANIA;
  } catch {
    return CATANIA;
  }
}

export function useArea(): [Area, (a: Area) => void] {
  const [area, setArea] = useState<Area>(CATANIA);

  useEffect(() => {
    const sync = () => setArea(readArea());
    sync();
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);

  function change(a: Area) {
    setArea(a);
    try {
      window.localStorage.setItem(KEY, JSON.stringify(a));
      window.dispatchEvent(new Event(EVENT));
    } catch {
      /* sin almacenamiento: la zona vale solo en esta pantalla */
    }
  }

  return [area, change];
}

type OsmResult = { lat: string; lon: string; name?: string; address?: Record<string, string> };

const cityName = (r: OsmResult) =>
  r.address?.city ?? r.address?.town ?? r.address?.village ?? r.address?.municipality ?? r.name ?? "";

/** Busca una ciudad por nombre en OpenStreetMap. `null` si no existe. */
export async function searchCity(query: string, lang: string): Promise<Area | null> {
  const url = `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=1&featureType=settlement&accept-language=${lang}&q=${encodeURIComponent(query)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(String(res.status));
  const [r] = (await res.json()) as OsmResult[];
  return r ? { name: cityName(r) || query, lat: Number(r.lat), lng: Number(r.lon) } : null;
}

/** Nombre de la ciudad de una posición. Se envía redondeada (~1 km) para no dar el punto exacto. */
export async function cityAt(lat: number, lng: number, lang: string): Promise<Area> {
  const la = Number(lat.toFixed(2));
  const lo = Number(lng.toFixed(2));
  if (distanceKm(CATANIA, { lat: la, lng: lo }) <= AREA_RADIUS_KM) return CATANIA;
  const url = `https://nominatim.openstreetmap.org/reverse?format=json&zoom=10&accept-language=${lang}&lat=${la}&lon=${lo}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(String(res.status));
  const r = (await res.json()) as OsmResult;
  return { name: cityName(r) || `${la}, ${lo}`, lat: la, lng: lo };
}
