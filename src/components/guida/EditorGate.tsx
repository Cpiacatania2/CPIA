"use client";

import Link from "next/link";
import { useState } from "react";

import { useEditor } from "@/lib/guida/access";
import { LOGIN_COPY } from "@/lib/guida/login-copy";
import { useLocale } from "@/lib/i18n/locale";

import { A11yButtons } from "./A11yButtons";

/** Pide ingresar antes de mostrar el alta de lugares y fotos. */
export function EditorGate({ children }: { children: React.ReactNode }) {
  const { locale } = useLocale();
  const copy = LOGIN_COPY[locale];
  const editor = useEditor();
  const [user, setUser] = useState("");
  const [code, setCode] = useState("");
  const [wrong, setWrong] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const ok = await editor.login(user, code);
    setWrong(!ok);
    if (ok) setCode("");
  }

  if (editor.name) {
    return (
      <>
        <div className="mx-auto flex max-w-2xl items-center justify-end gap-2 px-4 pt-3 text-sm font-bold text-heading sm:px-6">
          <span className="me-auto" dir="auto">👤 {editor.name}</span>
          <button type="button" onClick={editor.logout} className="min-h-10 underline">
            {copy.logout}
          </button>
        </div>
        {children}
      </>
    );
  }

  const input = "min-h-12 w-full rounded-lg border-2 border-green-600 bg-white px-3 text-lg font-semibold text-green-950";

  return (
    <div className="mx-auto max-w-md px-4 pb-28 pt-6 sm:px-6">
      <div className="flex items-center justify-between gap-2">
        <Link href="/guida/mappa" className="inline-flex min-h-11 items-center text-sm font-bold text-heading underline">
          ← {copy.back}
        </Link>
        <A11yButtons />
      </div>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-heading">{copy.title}</h1>
      <div aria-hidden className="azulejo-strip mt-3" />
      <p className="mt-3 text-base text-foreground">{copy.intro}</p>
      <form onSubmit={submit} className="mt-4 grid gap-3 rounded-2xl border-2 border-green-700 bg-green-950 tile-card p-4 text-green-50 sm:p-6">
        <label className="grid gap-1 text-base font-bold">
          {copy.user}
          <input value={user} onChange={(e) => setUser(e.target.value)} maxLength={40} autoComplete="username" className={input} />
        </label>
        <label className="grid gap-1 text-base font-bold">
          {copy.code}
          <input type="password" value={code} onChange={(e) => setCode(e.target.value)} maxLength={40} autoComplete="current-password" className={input} />
        </label>
        <button type="submit" className="min-h-12 rounded-lg bg-lime-300 px-4 text-lg font-extrabold text-green-950 hover:brightness-110">
          {copy.enter}
        </button>
        <p role="status" className="min-h-6 text-sm font-bold text-lime-300">
          {wrong ? copy.wrong : null}
        </p>
        <p className="text-sm text-green-200">{copy.note}</p>
      </form>
    </div>
  );
}
