import React from 'react';
import { AlertCircle } from 'lucide-react';

export function DemoBanner() {
  return (
    <div className="bg-amber-600 dark:bg-amber-700 text-white text-xs font-semibold py-2 px-4 text-center tracking-wide z-50 relative flex items-center justify-center gap-2 shadow-sm">
      <AlertCircle className="w-4 h-4 shrink-0" />
      <span>
        <strong>Sample Website Concept by Valentine</strong> — Demo Portfolio Project (Not a Real Business)
      </span>
    </div>
  );
}