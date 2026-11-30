"use client";

import { useEffect, useState } from "react";

/**
 * Acceso de demostración para cargar lugares. NO es seguridad real: el sitio es estático y
 * cualquiera con conocimientos técnicos puede saltearlo. Una versión real necesita usuarios en un servidor.
 * Acá va solo la huella SHA-256 del código de la escuela; para cambiarlo, reemplazarla.
 */
const CODE_HASH = "b693d0f6f96bbe2f6c905ebb67ea98903e24be656524e3ab93d36f0c0ca716c7";
const KEY = "guida-editor";

async function sha256(text: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Sesión de la persona que carga lugares; se cierra al cerrar la pestaña. */
export function useEditor() {
  const [name, setName] = useState<string | null>(null);

  useEffect(() => {
    setName(window.sessionStorage.getItem(KEY));
  }, []);

  async function login(user: string, code: string): Promise<boolean> {
    if (!user.trim() || (await sha256(code.trim().toLowerCase())) !== CODE_HASH) return false;
    window.sessionStorage.setItem(KEY, user.trim());
    setName(user.trim());
    return true;
  }

  function logout() {
    window.sessionStorage.removeItem(KEY);
    setName(null);
  }

  return { name, login, logout };
}
