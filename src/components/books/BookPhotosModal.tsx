"use client";

import React, { useState } from "react";
import { X, ChevronLeft, ChevronRight, Camera } from "lucide-react";

interface BookPhotosModalProps {
  isOpen: boolean;
  onClose: () => void;
  photos: string[];
  bookTitle: string;
  sellerName: string;
  condition: string;
}

export default function BookPhotosModal({
  isOpen,
  onClose,
  photos,
  bookTitle,
  sellerName,
  condition,
}: BookPhotosModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!isOpen || photos.length === 0) return null;

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % photos.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="photo-modal-title"
    >
      <div className="relative w-full max-w-3xl rounded-2xl bg-[var(--surface)] text-[var(--text-dark)] border border-[var(--border)] shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[var(--border)] flex items-center justify-between bg-[var(--surface-muted)]">
          <div className="flex items-center gap-2">
            <Camera className="w-4 h-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            <div>
              <h3 id="photo-modal-title" className="text-sm font-bold text-[var(--text-dark)]">
                Actual Book Photos — {condition.replace("_", " ")}
              </h3>
              <p className="text-xs text-[var(--text-muted)] truncate max-w-md">
                Uploaded by {sellerName} for "{bookTitle}"
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            type="button"
            className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-dark)] hover:bg-[var(--border)] transition-colors"
            aria-label="Close photo preview"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Main Photo Display */}
        <div className="relative flex-1 bg-black/90 min-h-[350px] max-h-[500px] flex items-center justify-center p-4 overflow-hidden select-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photos[activeIndex]}
            alt={`Photo ${activeIndex + 1} of ${bookTitle}`}
            className="max-h-[460px] w-auto max-w-full object-contain rounded-lg shadow-lg"
          />

          {/* Navigation Arrows */}
          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:bg-black/90 transition-colors shadow-md"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-6 h-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:bg-black/90 transition-colors shadow-md"
                aria-label="Next photo"
              >
                <ChevronRight className="w-6 h-6" aria-hidden="true" />
              </button>
            </>
          )}

          {/* Counter badge */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/70 text-white text-xs font-semibold backdrop-blur-xs">
            {activeIndex + 1} / {photos.length}
          </div>
        </div>

        {/* Thumbnails row */}
        {photos.length > 1 && (
          <div className="p-3 border-t border-[var(--border)] bg-[var(--surface-muted)] flex items-center justify-center gap-3 overflow-x-auto">
            {photos.map((p, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveIndex(i)}
                className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                  activeIndex === i ? "border-amber-600 scale-105" : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
