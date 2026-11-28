"use client";

import { useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { X, MapPin } from "lucide-react";
import type { Project } from "@/types/projects";
import { Button } from "@/components/ui/Button";

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (project) {
      triggerRef.current = document.activeElement as HTMLElement;
      document.body.style.overflow = "hidden";
      setTimeout(() => closeRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = "";
      triggerRef.current?.focus();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "Tab" && overlayRef.current) {
        const focusable = overlayRef.current.querySelectorAll<HTMLElement>(
          'button, [href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    },
    [onClose]
  );

  if (!project) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8 bg-neutral-950/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onKeyDown={handleKeyDown}
    >
      <div
        className="absolute inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto z-10 border border-neutral-200">
        <button
          ref={closeRef}
          onClick={onClose}
          className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-white/90 shadow flex items-center justify-center hover:bg-white transition-colors"
          aria-label="Close project details"
        >
          <X className="h-5 w-5 text-neutral-700" aria-hidden="true" />
        </button>

        <div className="relative aspect-[16/10] bg-neutral-900">
          <Image
            src={project.image}
            alt={project.alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 768px"
            priority
          />
        </div>

        <div className="p-6 md:p-8">
          <div className="flex items-center justify-between text-xs text-neutral-500 font-semibold mb-2">
            <span className="text-primary font-bold uppercase">{project.category}</span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-accent" />
              {project.location}
            </span>
          </div>
          <h2
            id="modal-title"
            className="font-heading text-2xl md:text-3xl font-bold text-neutral-900 mb-2"
          >
            {project.title}
          </h2>
          <p className="text-neutral-700 leading-relaxed mb-4 text-sm">
            {project.description}
          </p>
          <div className="bg-neutral-50 rounded-xl p-4 mb-6 border border-neutral-200">
            <p className="text-xs font-bold text-neutral-900 mb-1 uppercase tracking-wide">
              Scope of Work
            </p>
            <p className="text-neutral-700 text-sm">{project.scope}</p>
          </div>
          <Button
            href="/contact"
            variant="primary"
            size="md"
            className="w-full sm:w-auto"
          >
            Request a Free Estimate
          </Button>
        </div>
      </div>
    </div>
  );
}
