"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "@/types/projects";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const projectImages: Record<string, string[]> = {
  "1": [
    "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=900&h=600&fit=crop&q=80",
    "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=900&h=600&fit=crop&q=80",
    "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&h=600&fit=crop&q=80",
  ],
  "2": [
    "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=900&h=600&fit=crop&q=80",
    "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=900&h=600&fit=crop&q=80",
  ],
  "3": [
    "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=900&h=600&fit=crop&q=80",
    "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&h=600&fit=crop&q=80",
    "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=900&h=600&fit=crop&q=80",
  ],
};

const fallbackImages = [
  "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&h=600&fit=crop&q=80",
];

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  const [currentImage, setCurrentImage] = useState(0);
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const images = project
    ? projectImages[project.id] || fallbackImages
    : [];

  useEffect(() => {
    if (project) {
      triggerRef.current = document.activeElement as HTMLElement;
      setCurrentImage(0);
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
      } else if (e.key === "ArrowLeft" && images.length > 1) {
        setCurrentImage((i) => (i === 0 ? images.length - 1 : i - 1));
      } else if (e.key === "ArrowRight" && images.length > 1) {
        setCurrentImage((i) => (i === images.length - 1 ? 0 : i + 1));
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
    [onClose, images.length]
  );

  if (!project) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onKeyDown={handleKeyDown}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-neutral-900/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="relative bg-white rounded-card shadow-elevated w-full max-w-3xl max-h-[90vh] overflow-y-auto z-10">
        {/* Close button */}
        <button
          ref={closeRef}
          onClick={onClose}
          className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-white/90 shadow-card flex items-center justify-center hover:bg-white transition-colors"
          aria-label="Close project details"
        >
          <X className="h-5 w-5 text-neutral-700" aria-hidden="true" />
        </button>

        {/* Image Carousel */}
        <div className="relative aspect-[16/10] bg-neutral-200">
          {images.length > 0 && (
            <Image
              src={images[currentImage]}
              alt={`${project.title} - Image ${currentImage + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
              priority
            />
          )}

          {images.length > 1 && (
            <>
              <button
                onClick={() =>
                  setCurrentImage((i) =>
                    i === 0 ? images.length - 1 : i - 1
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 shadow-card flex items-center justify-center hover:bg-white transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                onClick={() =>
                  setCurrentImage((i) =>
                    i === images.length - 1 ? 0 : i + 1
                  )
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 shadow-card flex items-center justify-center hover:bg-white transition-colors"
                aria-label="Next image"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentImage(i)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      i === currentImage ? "bg-white" : "bg-white/50"
                    }`}
                    aria-label={`Go to image ${i + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          <Badge className="mb-3">{project.category}</Badge>
          <h2
            id="modal-title"
            className="font-heading text-2xl md:text-3xl font-bold text-neutral-900 mb-1"
          >
            {project.title}
          </h2>
          <p className="text-neutral-400 text-sm mb-4">{project.location}</p>
          <p className="text-neutral-700 leading-relaxed mb-4">
            {project.description}
          </p>
          <div className="bg-neutral-50 rounded-card p-4 mb-6">
            <p className="text-sm font-semibold text-neutral-900 mb-1">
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
            Request a Similar Estimate
          </Button>
        </div>
      </div>
    </div>
  );
}