"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/attribution";

/** Registra la atribución de la sesión al primer render público. */
export function AttributionCapture() {
  useEffect(() => {
    captureAttribution();
  }, []);
  return null;
}
