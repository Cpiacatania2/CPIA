"use client";

import "leaflet/dist/leaflet.css";

import type { Map as LeafletMap, LayerGroup } from "leaflet";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

import { ARTE_PHOTOS, BENESSERE_PHOTOS, SPORT_PHOTOS } from "@/data/guida/benessere-gallery";
import { approvedPlaces, type GuidaCategory, type GuidaPlace } from "@/data/guida/places";
import { VENUES, VENUE_SPORTS, type VenueSport } from "@/data/guida/venues";
import { GUIDA_COPY, SPEECH_LANG } from "@/lib/guida/copy";
import { EXTRAS_COPY, GUIDA_ROUTES } from "@/lib/guida/extras";
import { inArea, isCatania, useArea } from "@/lib/guida/area";
import { AREA_COPY } from "@/lib/guida/area-copy";
import { toPlace, toVenue, useUserPlaces } from "@/lib/guida/user-places";
import { HOME_COPY } from "@/lib/guida/home-copy";
import { useLocale, type Locale } from "@/lib/i18n/locale";
import { withBasePath } from "@/lib/routing/base-path";

import { A11yButtons } from "./A11yButtons";
import { AreaPicker } from "./AreaPicker";
import { GuidaGallery } from "./GuidaGallery";
import { HymnPlayer } from "./HymnPlayer";
import { Picto } from "./Pictos";
import { SportVenues } from "./SportVenues";

const CATEGORY_COLOR: Record<GuidaCategory, string> = {
  sport: "#15803d",
  arte: "#4d7c0f",
  benessere: "#0f766e",
};
const CATEGORIES: GuidaCategory[] = ["sport", "arte", "benessere"];

type Tab = "simple" | "mine" | "info";

export function GuidaExplorer() {
  const { locale } = useLocale();
  const copy = GUIDA_COPY[locale];
  const [area, setArea] = useArea();
  const userPlaces = useUserPlaces();
  const areaCopy = AREA_COPY[locale];
  const inCatania = isCatania(area);
  // De la zona elegida: los lugares de la guía y los que cargó la persona. Los deportivos cargados van como centros.
  const places = useMemo(
    () => [...approvedPlaces(), ...userPlaces.items.filter((p) => p.category !== "sport").map(toPlace)].filter((p) => inArea(area, p)),
    [area, userPlaces.items],
  );
  const areaVenues = useMemo(
    () => [...VENUES, ...userPlaces.items.filter((p) => p.category === "sport").map(toVenue)].filter((v) => inArea(area, v)),
    [area, userPlaces.items],
  );
  const userPhotos = userPlaces.items.filter((p) => p.photo && inArea(area, p));

  const [filter, setFilter] = useState<GuidaCategory | "all">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab | null>(null);
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);
  const speaking = speakingKey === "place";
  const [routeId, setRouteId] = useState<string | null>(null);
  const extras = EXTRAS_COPY[locale];
  const router = useRouter();
  const [sportKind, setSportKind] = useState<VenueSport | "all">("all");

  const [position, setPosition] = useState<{ lat: number; lng: number } | null>(null);

  const mapEl = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const selectRef = useRef<(id: string) => void>(() => {});
  const mapRef = useRef<LeafletMap | null>(null);
  const layerRef = useRef<LayerGroup | null>(null);
  const [mapReady, setMapReady] = useState(false);

  const route = GUIDA_ROUTES.find((r) => r.id === routeId) ?? null;
  const visible = useMemo(
    () =>
      places.filter(
        (p) =>
          (filter === "all" || p.category === filter) &&
          (filter !== "sport" || sportKind === "all") &&
          (!route || route.placeIds.includes(p.id)),
      ),
    [places, filter, route, sportKind],
  );
  const venues = useMemo(
    () => (filter === "sport" ? areaVenues.filter((v) => sportKind === "all" || v.sport === sportKind) : []),
    [filter, sportKind, areaVenues],
  );
  const selected = places.find((p) => p.id === selectedId) ?? null;

  // Inicializa el mapa (solo en el navegador).
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !mapEl.current || mapRef.current) return;
      const map = L.map(mapEl.current, { scrollWheelZoom: false }).setView([37.68, 15.05], 10);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);
      layerRef.current = L.layerGroup().addTo(map);
      mapRef.current = map;
      setMapReady(true);
    })();
    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
      layerRef.current = null;
    };
  }, []);

  // Dibuja los pines según filtro y selección.
  useEffect(() => {
    if (!mapReady || !layerRef.current) return;
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !layerRef.current) return;
      const layer = layerRef.current;
      layer.clearLayers();
      for (const p of visible) {
        const active = p.id === selectedId;
        const size = active ? 38 : 30;
        const icon = L.divIcon({
          className: "",
          iconSize: [size, size],
          iconAnchor: [size / 2, size / 2],
          html: `<div style="width:${size}px;height:${size}px;border-radius:9999px;background:${CATEGORY_COLOR[p.category]};border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.45);color:#fff;font:700 13px/${size - 6}px system-ui;text-align:center">${copy.categories[p.category][0]}</div>`,
        });
        L.marker([p.lat, p.lng], { icon, title: p.name, keyboard: true })
          .on("click", () => selectRef.current(p.id))
          .addTo(layer);
      }
      for (const v of venues) {
        const emoji = VENUE_SPORTS.find((x) => x.id === v.sport)?.emoji ?? "";
        const icon = L.divIcon({
          className: "",
          iconSize: [34, 34],
          iconAnchor: [17, 17],
          html: `<div style="width:34px;height:34px;border-radius:9999px;background:#fff;border:3px solid ${CATEGORY_COLOR.sport};box-shadow:0 2px 6px rgba(0,0,0,.45);font:18px/28px system-ui;text-align:center">${emoji}</div>`,
        });
        L.marker([v.lat, v.lng], { icon, title: v.name, keyboard: true })
          .on("click", () => router.push(`/guida/sport/?luogo=${v.id}`))
          .addTo(layer);
      }
      if (venues.length > 0 && mapRef.current) {
        mapRef.current.fitBounds(L.latLngBounds(venues.map((v) => [v.lat, v.lng] as [number, number])), { padding: [40, 40], maxZoom: 13 });
      }
      if (route) {
        const pts = route.placeIds
          .map((id) => visible.find((p) => p.id === id))
          .filter((p): p is GuidaPlace => Boolean(p))
          .map((p) => [p.lat, p.lng] as [number, number]);
        if (pts.length > 1) {
          L.polyline(pts, { color: "#bef264", weight: 4, dashArray: "8 8", opacity: 0.95 }).addTo(layer);
        }
        if (pts.length > 0 && mapRef.current) mapRef.current.fitBounds(L.latLngBounds(pts), { padding: [60, 60], maxZoom: 13 });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [mapReady, visible, selectedId, copy, route, venues, router]);

  // Al cambiar de ciudad se mueve el mapa y se limpia lo elegido.
  useEffect(() => {
    if (!mapReady) return;
    setSelectedId(null);
    setRouteId(null);
    setSportKind("all");
    if (isCatania(area)) mapRef.current?.setView([37.68, 15.05], 10);
    else mapRef.current?.setView([area.lat, area.lng], 12);
  }, [area, mapReady]);

  // Marca "estás acá" y acerca el mapa. Va después del efecto de ciudad para ganarle el encuadre.
  useEffect(() => {
    if (!mapReady || !position) return;
    let cancelled = false;
    let remove = () => {};
    (async () => {
      const L = (await import("leaflet")).default;
      const map = mapRef.current;
      if (cancelled || !map) return;
      const icon = L.divIcon({
        className: "",
        iconSize: [26, 26],
        iconAnchor: [13, 13],
        html: '<div style="width:26px;height:26px;border-radius:9999px;background:#2563eb;border:4px solid #fff;box-shadow:0 0 0 8px rgba(37,99,235,.35),0 2px 6px rgba(0,0,0,.45)"></div>',
      });
      // Por encima de los pines, para que no quede tapado.
      const dot = L.marker([position.lat, position.lng], { icon, zIndexOffset: 1000, title: areaCopy.youAreHere })
        .addTo(map)
        .bindTooltip(areaCopy.youAreHere, { permanent: true, direction: "top", offset: [0, -16] });
      remove = () => dot.remove();
      map.setView([position.lat, position.lng], 13);
      mapEl.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    })();
    return () => {
      cancelled = true;
      remove();
    };
  }, [mapReady, position, areaCopy]);

  // Centra el mapa en la ficha elegida.
  useEffect(() => {
    if (selected && mapRef.current) mapRef.current.flyTo([selected.lat, selected.lng], 12);
  }, [selected]);

  // Corta el audio al cambiar de ficha, pestaña o idioma, o al salir.
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, [selectedId, tab, locale]);
  useEffect(() => setSpeakingKey(null), [selectedId, tab, locale]);

  useEffect(() => setTab(null), [locale]);

  // Viene de la home con #sport, #arte o #benessere: arranca ya filtrado.
  useEffect(() => {
    const h = window.location.hash.slice(1);
    if ((CATEGORIES as string[]).includes(h)) setFilter(h as GuidaCategory);
  }, []);

  // Por defecto se lee en el idioma elegido; el italiano fácil queda en su pestaña.
  const activeTab: Tab = tab === null || (tab === "mine" && locale === "it") ? (locale === "it" ? "simple" : "mine") : tab;

  function textFor(p: GuidaPlace): { text: string; lang: Locale } {
    if (activeTab === "simple") return { text: p.text.it, lang: "it" };
    if (activeTab === "mine") return { text: p.text[locale], lang: locale };
    return { text: p.practical[locale], lang: locale };
  }

  function toggleAudio(key: string, text: string, lang: Locale) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const synth = window.speechSynthesis;
    if (speakingKey === key) {
      synth.cancel();
      setSpeakingKey(null);
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = SPEECH_LANG[lang];
    u.onend = () => setSpeakingKey(null);
    u.onerror = () => setSpeakingKey(null);
    synth.cancel();
    synth.speak(u);
    setSpeakingKey(key);
  }

  const tabs: { id: Tab; label: string }[] = [
    ...(locale === "it" ? [] : [{ id: "mine" as Tab, label: copy.tabs.mine }]),
    { id: "simple", label: copy.tabs.simple },
    { id: "info", label: copy.tabs.info },
  ];

  // Botones tipo azulejo: esquinas poco redondeadas, mismo ancho dentro de cada fila.
  const seg = (active: boolean) =>
    `flex min-h-11 items-center justify-center rounded-lg border-2 px-2 text-center text-xs font-bold leading-tight transition-colors sm:text-sm ${
      active ? "border-lime-300 bg-lime-300 text-green-950" : "border-green-600 bg-green-800 text-green-50 hover:border-lime-300"
    }`;
  const util =
    "inline-flex min-h-10 items-center justify-center rounded-lg border-2 px-3 text-sm font-extrabold transition-colors";

  function selectPlace(id: string) {
    setSelectedId(id);
    setTab(null);
    // En pantallas chicas la ficha queda debajo del mapa: la acercamos a la vista.
    if (window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() => cardRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
    }
  }

  useEffect(() => {
    selectRef.current = selectPlace;
  });

  return (
    <div className="mx-auto max-w-6xl px-4 pb-28 pt-3 sm:px-6 sm:pt-4">
      <div className="mb-2 flex flex-wrap items-center justify-end gap-2">
        <Link href="/guida" className={`${util} me-auto border-green-950/30 text-heading hover:border-green-950`}>
          ← {HOME_COPY[locale].back}
        </Link>

        <A11yButtons />
        <Link href="/guida/progetto" className={`${util} border-green-950 bg-green-950 text-lime-300 hover:brightness-125`}>
          {extras.projectLink} →
        </Link>
      </div>
      <header className="flex items-center gap-3 rounded-2xl border border-[#0f4c6e]/20 bg-[#fffdf6] p-3 shadow-[var(--shadow-card)] sm:gap-5 sm:p-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={withBasePath("/guida/brand/logo-mark.webp")}
          alt=""
          width={256}
          height={256}
          className="h-16 w-16 shrink-0 sm:h-24 sm:w-24"
        />
        <div className="min-w-0">
          <h1 className="font-brand text-[1.45rem] font-extrabold leading-[1.1] text-[#0f4c6e] sm:text-4xl" lang="it">
            Tra Zagare <em className="font-semibold text-[#c2410c]">e</em> Merendine
          </h1>
          <p className="mt-1 text-[13px] leading-snug text-[#1e3a4c] sm:text-base">{copy.subtitle}</p>
        </div>
      </header>
      <div aria-hidden className="azulejo-strip mt-3" />
      <HymnPlayer copy={extras.hymn} />

      <Link
        href="/guida/frasi"
        className="mt-3 flex items-center gap-4 rounded-2xl border-2 border-green-700 bg-green-950 tile-card p-4 text-green-50 transition-colors hover:border-lime-300 sm:p-5"
      >
        <span className="flex shrink-0 gap-1">
          <Picto id="passport" size={56} />
          <Picto id="doctor" size={56} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-2xl font-extrabold text-white">{extras.phrasesTitle}</span>
          <span className="mt-1 block text-sm text-green-100">{extras.phrasesHint}</span>
        </span>
        <span aria-hidden className="shrink-0 rounded-lg bg-lime-300 px-4 py-2 text-lg font-extrabold text-green-950">→</span>
      </Link>

      <section className="mt-3 grid gap-3 rounded-2xl border-2 border-green-950/20 bg-[#fffdf6] p-3 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-x-4 sm:p-4">
        <h2 className="text-xs font-extrabold uppercase tracking-wide text-green-950">{extras.categories}</h2>
        <div className="grid grid-cols-4 gap-2" role="group" aria-label={extras.categories}>
          <button type="button" className={seg(filter === "all")} aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
            {copy.all}
          </button>
          {CATEGORIES.map((c) => (
            <button key={c} type="button" className={seg(filter === c)} aria-pressed={filter === c} onClick={() => setFilter(c)}>
              <span
                aria-hidden
                className="me-1.5 hidden h-3 w-3 shrink-0 rounded-full border border-white/70 sm:inline-block"
                style={{ background: CATEGORY_COLOR[c] }}
              />
              {copy.categories[c]}
            </button>
          ))}
        </div>

        <h2 className={`text-xs font-extrabold uppercase tracking-wide text-green-950 ${inCatania ? "" : "hidden"}`}>{extras.routes}</h2>
        <div className={`auto-cols-fr grid-flow-col gap-2 ${inCatania ? "grid" : "hidden"}`} role="group" aria-label={extras.routes}>
          <button type="button" className={seg(routeId === null)} aria-pressed={routeId === null} onClick={() => setRouteId(null)}>
            {extras.allRoutes}
          </button>
          {GUIDA_ROUTES.map((r) => (
            <button
              key={r.id}
              type="button"
              className={seg(routeId === r.id)}
              aria-pressed={routeId === r.id}
              onClick={() => {
                setRouteId(r.id);
                setFilter("all");
                setSelectedId(null);
              }}
            >
              {r.name[locale]}
            </button>
          ))}
        </div>
      </section>

      <AreaPicker area={area} onChange={setArea} onPosition={setPosition} />

      <div className="mt-3 grid gap-3 sm:gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div
          ref={mapEl}
          className="isolate h-[290px] w-full overflow-hidden rounded-2xl border-2 border-green-950/30 sm:h-[480px]"
          role="application"
          aria-label={copy.title}
          dir="ltr"
        />

        <section
          ref={cardRef}
          className="scroll-mt-4 rounded-2xl border-2 border-green-700 bg-green-950 tile-card p-5 text-green-50 sm:p-6 lg:max-h-[480px] lg:overflow-y-auto"
          aria-live="polite"
        >
          {filter === "sport" && !selected ? (
            <SportVenues kind={sportKind} onKind={setSportKind} venues={venues} hasOther={areaVenues.some((v) => v.sport === "altro")} />
          ) : selected ? (
            <>
              <button
                type="button"
                className="mb-3 inline-flex min-h-10 items-center rounded-lg border-2 border-green-600 px-3 text-sm font-bold text-green-50 hover:border-lime-300"
                onClick={() => setSelectedId(null)}
              >
                ← {extras.allRoutes}
              </button>
              <p className="text-sm font-bold text-lime-300">
                {copy.categories[selected.category]} · {selected.town}
              </p>
              <h2 className="font-display text-xl font-extrabold leading-tight text-white">{selected.name}</h2>
              {selected.userAdded ? (
                <p className="mt-2 inline-block rounded-md bg-amber-200 px-2 py-1 text-xs font-semibold text-amber-950 sm:text-sm">{areaCopy.review}</p>
              ) : null}
              {selected.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={selected.photo} alt="" className="mt-3 max-h-56 w-full rounded-lg object-cover" />
              ) : null}
              {selected.isExample ? (
                <p className="mt-2 inline-block rounded-md bg-amber-200 px-2 py-1 text-xs font-semibold text-amber-950 sm:text-sm">
                  {copy.example}
                </p>
              ) : null}

              <div className="mt-3 grid auto-cols-fr grid-flow-col gap-1 rounded-xl bg-green-900 p-1" role="tablist">
                {tabs.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === t.id}
                    className={`min-h-11 rounded-lg px-2 text-xs font-bold leading-tight transition-colors sm:text-sm ${
                      activeTab === t.id ? "bg-lime-300 text-green-950" : "text-green-50 hover:bg-green-800"
                    }`}
                    onClick={() => setTab(t.id)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {(() => {
                const { text, lang } = textFor(selected);
                return (
                  <>
                    <p className="mt-4 text-base leading-relaxed sm:text-lg" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
                      {text}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        type="button"
                        className="inline-flex min-h-12 flex-1 items-center justify-center whitespace-nowrap rounded-lg bg-lime-300 px-5 text-base font-extrabold text-green-950 hover:brightness-110 sm:flex-none"
                        onClick={() => toggleAudio("place", text, lang)}
                        aria-pressed={speaking}
                      >
                        {speaking ? `■ ${copy.stop}` : `▶ ${copy.listen}`}
                      </button>
                      <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${selected.lat},${selected.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-12 flex-1 items-center justify-center whitespace-nowrap rounded-lg border-2 border-lime-300 px-5 text-base font-extrabold text-lime-300 hover:bg-green-900 sm:flex-none"
                      >
                        ➜ {extras.directions}
                      </a>
                    </div>
                  </>
                );
              })()}
            </>
          ) : (
            <>
              <p className="text-sm font-bold text-lime-300">{copy.pickPlace}</p>
              <p className="mt-1 text-sm text-green-200">{copy.places(visible.length)}</p>
              {visible.length === 0 ? (
                <div className="mt-3 rounded-lg border-2 border-dashed border-lime-300/70 p-3" role="status">
                  <p className="text-base font-bold">
                    {areaCopy.empty} <span dir="auto">{area.name}</span>.
                  </p>
                  <Link href="/guida/aggiungi" className="mt-2 inline-flex min-h-11 items-center rounded-lg bg-lime-300 px-4 text-sm font-extrabold text-green-950">
                    + {areaCopy.addFirst}
                  </Link>
                </div>
              ) : null}
              <ul className="mt-3 grid gap-2">
                {visible.map((p) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => selectPlace(p.id)}
                      className="flex min-h-12 w-full items-center gap-3 rounded-lg border-2 border-green-600 bg-green-900 px-3 py-2 text-start text-green-50 hover:border-lime-300"
                    >
                      <span
                        aria-hidden
                        className="h-4 w-4 shrink-0 rounded-full border border-white/70"
                        style={{ background: CATEGORY_COLOR[p.category] }}
                      />
                      <span className="min-w-0 flex-1 text-sm font-bold">{p.name}</span>
                      <span className="shrink-0 text-xs font-semibold text-green-200">{p.town}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      </div>

      {userPhotos.filter((p) => filter === "all" || p.category === filter).length > 0 ? (
        <section className="mt-4 rounded-2xl border-2 border-green-700 bg-green-950 tile-card p-4 text-green-50">
          <h2 className="font-display text-xl font-extrabold text-white">{areaCopy.userPhotos}</h2>
          <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {userPhotos
              .filter((p) => filter === "all" || p.category === filter)
              .map((p) => (
                <li key={p.id}>
                  <figure>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.photo} alt={p.name} className="aspect-square w-full rounded-lg object-cover" />
                    <figcaption className="mt-1 text-xs font-semibold">
                      {copy.categories[p.category]} · <span dir="auto">{p.name}</span> · {areaCopy.review}
                    </figcaption>
                  </figure>
                </li>
              ))}
          </ul>
        </section>
      ) : null}
      {inCatania && (filter === "all" || filter === "arte") ? (
        <GuidaGallery
          copy={extras.gallery}
          photos={ARTE_PHOTOS}
          folder="arte"
          title={extras.artGallery.title}
          hint={extras.artGallery.hint}
        />
      ) : null}
      {inCatania && (filter === "all" || filter === "sport") ? (
        <GuidaGallery
          copy={extras.gallery}
          photos={SPORT_PHOTOS}
          folder="deporte"
          title={extras.sportGallery.title}
          hint={extras.sportGallery.hint}
        />
      ) : null}
      {inCatania && (filter === "all" || filter === "benessere") ? (
        <GuidaGallery
          copy={extras.gallery}
          photos={BENESSERE_PHOTOS}
          folder="benessere"
          title={extras.gallery.title}
          hint={extras.gallery.hint}
        />
      ) : null}

    </div>
  );
}
