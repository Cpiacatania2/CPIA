import type { Metadata } from "next";
import { Suspense } from "react";

import { SportView } from "@/components/guida/SportView";

export const metadata: Metadata = {
  title: { absolute: "Sport – Tra Zagare e Merendine" },
  description: "Calcio, pallavolo e padel a Catania: scegli un posto e iscriviti, oppure organizza tu. CPIA Catania 2 – EPALE Edu Hack 2026.",
  alternates: { canonical: "/guida/sport/" },
};

export default function SportPage() {
  return (
    <Suspense>
      <SportView />
    </Suspense>
  );
}
