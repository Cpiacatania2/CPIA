"use client";

import { useEffect, useState } from "react";

import { REVIEWS_COPY } from "@/lib/guida/reviews-copy";
import { useLocale } from "@/lib/i18n/locale";

const STORAGE_KEY = "guida-reviews";
const VISIBLE = 5;

type Review = { id: string; name: string; stars: number; text: string };

function readReviews(): Review[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const v = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(v) ? (v as Review[]) : [];
  } catch {
    return [];
  }
}

function writeReviews(list: Review[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    /* sin almacenamiento: el estado en pantalla igual funciona */
  }
}

export function ReviewsSection() {
  const { locale } = useLocale();
  const copy = REVIEWS_COPY[locale];
  const [reviews, setReviews] = useState<Review[]>([]);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [stars, setStars] = useState(0);
  const [status, setStatus] = useState<"saved" | "missing" | null>(null);

  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    setReviews(readReviews());
  }, []);

  function save(list: Review[]) {
    setReviews(list);
    writeReviews(list);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!stars || !text.trim()) {
      setStatus("missing");
      return;
    }
    save([{ id: String(Date.now()), name: name.trim(), stars, text: text.trim() }, ...reviews]);
    setName("");
    setText("");
    setStars(0);
    setStatus("saved");
  }

  const field = "rounded-lg border-2 border-green-600 bg-white px-3 text-lg font-semibold text-green-950";

  return (
    <section aria-labelledby="recensioni" className="mt-6 rounded-2xl border-2 border-green-700 bg-green-950 tile-card p-4 text-green-50 sm:p-6">
      <h2 id="recensioni" className="font-display text-2xl font-extrabold text-white">
        <span aria-hidden>⭐ </span>
        {copy.title}
      </h2>
      <p className="mt-2 text-base text-green-100">{copy.intro}</p>

      <form onSubmit={submit} className="mt-3 grid gap-3">
        <fieldset>
          <legend className="text-base font-bold">{copy.rating}</legend>
          <div className="mt-1 flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <label
                key={n}
                className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-lg text-4xl leading-none text-lime-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-lime-300"
              >
                <input type="radio" name="stars" value={n} checked={stars === n} onChange={() => setStars(n)} className="sr-only" aria-label={`${n}/5`} />
                <span aria-hidden>{n <= stars ? "★" : "☆"}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="grid gap-1 text-base font-bold">
          {copy.name}
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={40} autoComplete="given-name" className={`min-h-12 ${field}`} />
        </label>
        <label className="grid gap-1 text-base font-bold">
          {copy.comment}
          <textarea value={text} onChange={(e) => setText(e.target.value)} maxLength={500} rows={3} className={`py-2 ${field}`} />
        </label>
        <button type="submit" className="min-h-12 rounded-lg bg-lime-300 px-4 text-lg font-extrabold text-green-950 hover:brightness-110">
          {copy.submit}
        </button>
      </form>
      <p role="status" className="mt-2 min-h-6 text-sm font-bold text-lime-300">
        {status ? copy[status] : null}
      </p>
      <p className="text-sm text-green-200">{copy.note}</p>

      {reviews.length > 0 ? (
        <ul className="mt-4 grid gap-2">
          {(showAll ? reviews : reviews.slice(0, VISIBLE)).map((r) => (
            <li key={r.id} className="rounded-lg bg-green-900 px-3 py-2">
              <div className="flex items-center gap-3">
                <strong className="min-w-0 flex-1 truncate text-base">{r.name || copy.anonymous}</strong>
                <span role="img" aria-label={`${r.stars}/5`} className="text-lg text-lime-300">
                  {"★".repeat(r.stars)}
                  {"☆".repeat(5 - r.stars)}
                </span>
              </div>
              <p className="mt-1 whitespace-pre-line break-words text-base" dir="auto">{r.text}</p>
              <button
                type="button"
                onClick={() => save(reviews.filter((x) => x.id !== r.id))}
                className="mt-1 min-h-10 text-sm font-bold text-green-200 underline hover:text-lime-300"
              >
                {copy.remove}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      {reviews.length > VISIBLE ? (
        <button
          type="button"
          aria-expanded={showAll}
          onClick={() => setShowAll(!showAll)}
          className="mt-3 min-h-12 w-full rounded-lg border-2 border-green-600 px-4 text-base font-bold hover:border-lime-300"
        >
          {showAll ? copy.less : `${copy.more} (${reviews.length - VISIBLE})`}
        </button>
      ) : null}
    </section>
  );
}
