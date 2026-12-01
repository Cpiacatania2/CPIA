"use client";

import "leaflet/dist/leaflet.css";

import type { Map as LeafletMap } from "leaflet";
import Link from "next/link";
import { useEffect, useRef } from "react";

import { approvedPlaces } from "@/data/guida/places";
import { useArea } from "@/lib/guida/area";

/** Vista previa del mapa junto a la rueda: no se arrastra, toda ella lleva al mapa. */
export function HomeMapCard({ label }: { label: string }) {
  const [area] = useArea();
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    let map: LeafletMap | null = null;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !el.current) return;
      map = L.map(el.current, {
        zoomControl: false,
        dragging: false,
        scrollWheelZoom: false,
        doubleClickZoom: false,
        touchZoom: false,
        boxZoom: false,
        keyboard: false,
      }).setView([area.lat, area.lng], 9);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);
      for (const p of approvedPlaces()) {
        L.circleMarker([p.lat, p.lng], { radius: 5, color: "#fff", weight: 2, fillColor: "#c2410c", fillOpacity: 1, interactive: false }).addTo(map);
      }
    })();
    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [area]);

  return (
    <div className="mx-auto flex w-full max-w-[22rem] flex-col overflow-hidden rounded-2xl border-4 border-[#fffdf6] bg-green-950 shadow-[var(--shadow-elevated)]">
      <div className="relative isolate h-48" dir="ltr">
        <div ref={el} aria-hidden className="h-full w-full" />
        <Link href="/guida/mappa" aria-label={label} tabIndex={-1} className="absolute inset-0 z-[500]" />
      </div>
      <Link href="/guida/mappa" className="flex min-h-12 items-center justify-center px-2 py-2 text-center text-sm font-extrabold text-lime-300 hover:underline">
        🗺️ {label} →
      </Link>
    </div>
  );
}
