/**
 * Lugares reales de Catania para hacer deporte (consultados el 30/11/2026 en fichas públicas).
 * Horarios, precios y disponibilidad hay que confirmarlos con cada centro.
 * Coordenadas de OpenStreetMap a partir de la dirección; la del PalaArcidiacono es la del CUS (aproximada).
 */
export type VenueSport = "calcio" | "pallavolo" | "padel" | "altro";

export const VENUE_SPORTS: { id: VenueSport; emoji: string }[] = [
  { id: "calcio", emoji: "⚽" },
  { id: "pallavolo", emoji: "🏐" },
  { id: "padel", emoji: "🎾" },
  { id: "altro", emoji: "🏅" },
];

export type Venue = { id: string; name: string; sport: VenueSport; address: string; lat: number; lng: number; photo?: string; userAdded?: boolean };

export const VENUES: Venue[] = [
  { id: "sportitalia", name: "Centro Sportivo Sportitalia", sport: "calcio", address: "Via Valdisavoia 7, Catania", lat: 37.518, lng: 15.07246 },
  { id: "xxxi-maggio", name: "Campi Sportivi XXXI Maggio", sport: "calcio", address: "Via Selvosa 50, Catania", lat: 37.50586, lng: 15.06264 },
  { id: "palacatania", name: "PalaCatania", sport: "pallavolo", address: "Corso Indipendenza 227, Catania", lat: 37.50319, lng: 15.05615 },
  { id: "pala-arcidiacono", name: "PalaArcidiacono (CUS Catania)", sport: "pallavolo", address: "Via Santa Sofia, Catania", lat: 37.52614, lng: 15.07115 },
  { id: "mas-padel", name: "Mas Padel Center", sport: "padel", address: "Via del Canalicchio 12, Catania", lat: 37.53832, lng: 15.09183 },
  { id: "gate23", name: "Gate23 Padel Center", sport: "padel", address: "Via San Giuseppe alla Rena 94, Catania", lat: 37.46807, lng: 15.08285 },
  { id: "padel-weiss", name: "Padel Weiss", sport: "padel", address: "Via Messina 587/A, Catania", lat: 37.53174, lng: 15.11187 },
];
