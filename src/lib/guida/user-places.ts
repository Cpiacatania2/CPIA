"use client";

import { useEffect, useState } from "react";

import type { GuidaCategory, GuidaPlace } from "@/data/guida/places";
import type { Venue, VenueSport } from "@/data/guida/venues";

/**
 * Lugares cargados por las personas. Versión simulada: quedan solo en este dispositivo.
 * Para una versión real, reemplazar `read` y `write` por un servicio con base de datos y aprobación.
 */
export type UserPlace = {
  id: string;
  name: string;
  category: GuidaCategory;
  sport?: VenueSport;
  city: string;
  address: string;
  description: string;
  lat: number;
  lng: number;
  /** Foto reducida, como data URL JPEG. */
  photo?: string;
};

const KEY = "guida-user-places";

function read(): UserPlace[] {
  try {
    const v = JSON.parse(window.localStorage.getItem(KEY) ?? "[]") as unknown;
    return Array.isArray(v) ? (v as UserPlace[]) : [];
  } catch {
    return [];
  }
}

export function useUserPlaces() {
  const [items, setItems] = useState<UserPlace[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setItems(read());
    setLoaded(true);
  }, []);

  /** Devuelve `false` si no entra en el almacenamiento del navegador. */
  function write(next: UserPlace[]): boolean {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      return false;
    }
    setItems(next);
    return true;
  }

  return {
    items,
    loaded,
    add: (p: UserPlace) => write([p, ...read()]),
    remove: (id: string) => write(read().filter((p) => p.id !== id)),
  };
}

/** Los textos cargados no se traducen: se muestran igual en todos los idiomas. */
const same = (s: string) => ({ it: s, es: s, en: s, fr: s, ar: s, ro: s, ru: s, uk: s });

export function toPlace(p: UserPlace): GuidaPlace {
  return {
    id: p.id,
    name: p.name,
    category: p.category,
    town: p.city,
    lat: p.lat,
    lng: p.lng,
    isExample: false,
    status: "revisione",
    text: same(p.description || p.name),
    practical: same(p.address || p.city),
    photo: p.photo,
    userAdded: true,
  };
}

export function toVenue(p: UserPlace): Venue {
  return {
    id: p.id,
    name: p.name,
    sport: p.sport ?? "altro",
    address: p.address || p.city,
    lat: p.lat,
    lng: p.lng,
    photo: p.photo,
    userAdded: true,
  };
}

/** Reduce la foto a 900 px como máximo para no llenar el almacenamiento. */
export async function shrinkPhoto(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 900 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL("image/jpeg", 0.72);
}
