"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { MemoryItem } from "@/data/memories";
import { CameraDoodle } from "./Doodles";
import styles from "./PhotoLightbox.module.css";

interface PhotoLightboxProps {
  photos: MemoryItem[];
  activePhoto: MemoryItem | null;
  onClose: () => void;
  onSelectPhoto: (photo: MemoryItem) => void;
}

export function PhotoLightbox({
  photos,
  activePhoto,
  onClose,
  onSelectPhoto,
}: PhotoLightboxProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [activePhoto?.id]);

  useEffect(() => {
    if (!activePhoto) return;
    const currentIndex = photos.findIndex((p) => p.id === activePhoto.id);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && photos.length > 1) {
        const next = photos[(currentIndex + 1) % photos.length];
        onSelectPhoto(next);
      }
      if (e.key === "ArrowLeft" && photos.length > 1) {
        const prev = photos[(currentIndex - 1 + photos.length) % photos.length];
        onSelectPhoto(prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePhoto, photos, onClose, onSelectPhoto]);

  if (!activePhoto) return null;

  const currentIndex = photos.findIndex((p) => p.id === activePhoto.id);
  const goPrev = () => {
    if (photos.length <= 1) return;
    onSelectPhoto(photos[(currentIndex - 1 + photos.length) % photos.length]);
  };
  const goNext = () => {
    if (photos.length <= 1) return;
    onSelectPhoto(photos[(currentIndex + 1) % photos.length]);
  };

  return (
    <motion.div
      className={styles.backdrop}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo lightbox: ${activePhoto.caption}`}
    >
      <motion.div
        className={styles.lightboxCard}
        initial={{ opacity: 0, scale: 0.94, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 14 }}
        transition={{ duration: 0.22 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.topBar}>
          <span className={styles.counterPill}>
            Photo {currentIndex + 1} of {photos.length}
          </span>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close photo lightbox"
          >
            <X size={20} />
          </button>
        </div>

        <div className={styles.imageFrame}>
          {!imgError ? (
            <img
              src={activePhoto.src}
              alt={activePhoto.caption}
              className={styles.fullImage}
              onError={() => setImgError(true)}
            />
          ) : (
            <div className={styles.missingState}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: "0.75rem" }}>
                <CameraDoodle size={56} />
              </div>
              <p style={{ margin: "0 0 0.35rem", fontWeight: 600 }}>
                Photo slot ready for your real memory!
              </p>
              <p style={{ margin: 0, fontSize: "0.9rem" }}>
                Add your image file to:
              </p>
              <code className={styles.missingPath}>public{activePhoto.src}</code>
            </div>
          )}
        </div>

        <div className={styles.footerInfo}>
          <div style={{ flex: 1, minWidth: "220px" }}>
            <h3 className={styles.caption}>{activePhoto.caption}</h3>
            {activePhoto.date && (
              <span className={styles.date}>{activePhoto.date}</span>
            )}
            {activePhoto.description && (
              <p className={styles.description}>{activePhoto.description}</p>
            )}
          </div>

          {photos.length > 1 && (
            <div className={styles.navBtns}>
              <button
                type="button"
                className={styles.navBtn}
                onClick={goPrev}
                aria-label="Previous photo"
              >
                <ChevronLeft size={16} />
                <span>Prev</span>
              </button>
              <button
                type="button"
                className={styles.navBtn}
                onClick={goNext}
                aria-label="Next photo"
              >
                <span>Next</span>
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
