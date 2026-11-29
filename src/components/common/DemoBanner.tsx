"use client";

import React from "react";
import { Info } from "lucide-react";
import { businessConfig } from "@/config/business";

export function DemoBanner() {
  if (!businessConfig.flags.SHOW_PREVIEW_BANNER) return null;

  return (
    <aside
      aria-label="Website Status"
      className="bg-amber-500 text-neutral-950 text-xs font-bold py-1.5 px-4 text-center border-b border-amber-600/30 relative z-30"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-1.5">
        <Info className="w-3.5 h-3.5 shrink-0" />
        <span className="font-semibold tracking-wide">{businessConfig.flags.PREVIEW_BANNER_TEXT}</span>
      </div>
    </aside>
  );
}
