import type { Metadata } from "next";

import { AddPlaceView } from "@/components/guida/AddPlaceView";
import { EditorGate } from "@/components/guida/EditorGate";

export const metadata: Metadata = {
  title: { absolute: "Aggiungi un luogo – Tra Zagare e Merendine" },
  description: "Aggiungi un luogo di sport, arte o benessere nella tua città (versione dimostrativa). CPIA Catania 2.",
  alternates: { canonical: "/guida/aggiungi/" },
};

export default function AddPlacePage() {
  return (
    <EditorGate>
      <AddPlaceView />
    </EditorGate>
  );
}
