"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Expand, Sparkles } from "lucide-react";
import {
  MEMORIES,
  MEMORY_FILTERS,
  type MemoryFilterId,
  type MemoryItem,
} from "@/data/memories";
import { CameraDoodle } from "./Doodles";
import { PhotoLightbox } from "./PhotoLightbox";
import { VideoCard, VideoViewerModal } from "./VideoCard";
import styles from "./MemoryGallery.module.css";

interface PolaroidCardProps {
  memory: MemoryItem;
  index: number;
  onSelect: (memory: MemoryItem) => void;
}

function PolaroidCard({ memory, index, onSelect }: PolaroidCardProps) {
  const [hasError, setHasError] = useState(false);
  const tilt = memory.tilt ?? (index % 2 === 0 ? -1.8 : 1.8);

  return (
    <motion.button
      type="button"
      className={styles.polaroidCard}
      style={{ transform: `rotate(${tilt}deg)` }}
      onClick={() => onSelect(memory)}
      initial={{ opacity: 0, y: 22, rotate: tilt * 1.4 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.25) }}
      aria-label={`Open photo memory: ${memory.caption}`}
    >
      <div
        className={`washi-tape ${
          index % 2 === 0 ? "washi-tape--lavender" : ""
        } ${styles.polaroidTape}`}
      />

      <div className={styles.photoViewport}>
        {!hasError ? (
          <Image
            src={memory.src}
            alt={memory.caption}
            fill
            sizes="(max-width: 620px) 100vw, (max-width: 960px) 50vw, 33vw"
            className={styles.photoImg}
            onError={() => setHasError(true)}
          />
        ) : (
          <div className={styles.photoPlaceholder}>
            <CameraDoodle size={44} />
            <p className={styles.placeholderLabel}>Drop real photo here</p>
            <code className={styles.placeholderPath}>public{memory.src}</code>
          </div>
        )}

        <span className={styles.zoomHint}>
          <Expand size={11} />
          <span>View</span>
        </span>
      </div>

      <div className={styles.polaroidFooter}>
        <p className={styles.polaroidCaption}>{memory.caption}</p>
        <div className={styles.polaroidMeta}>
          <span className={styles.polaroidDate}>
            {memory.date || "Polaroid Exhibit"}
          </span>
          {memory.category && <span>#{memory.category}</span>}
        </div>
        {memory.description && (
          <p className={styles.polaroidDesc}>{memory.description}</p>
        )}
      </div>
    </motion.button>
  );
}

export function MemoryGallery() {
  const [activeFilter, setActiveFilter] = useState<MemoryFilterId>("all");
  const [selectedPhoto, setSelectedPhoto] = useState<MemoryItem | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<MemoryItem | null>(null);

  const filteredMemories = useMemo(() => {
    return MEMORIES.filter((item) => {
      if (activeFilter === "all") return true;
      if (activeFilter === "image" || activeFilter === "video") {
        return item.type === activeFilter;
      }
      return item.category === activeFilter;
    });
  }, [activeFilter]);

  const photoMemories = useMemo(
    () => filteredMemories.filter((m) => m.type === "image"),
    [filteredMemories]
  );

  return (
    <div>
      {/* Filter Buttons */}
      <div className={styles.filterBar} role="tablist" aria-label="Filter memories">
        {MEMORY_FILTERS.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(filter.id)}
              className={`${styles.filterChip} ${
                isActive ? styles.filterChipActive : ""
              }`}
            >
              {isActive && <Sparkles size={13} />}
              <span>{filter.label}</span>
            </button>
          );
        })}
      </div>

      {/* Memories Timeline Grid */}
      {filteredMemories.length > 0 ? (
        <div className={styles.timelineShell}>
          <div className={styles.timelineGrid}>
            {filteredMemories.map((memory, index) => (
              <div key={memory.id} className={styles.timelineSlot}>
                <span className={styles.exhibitTag}>
                  Exhibit #{String(index + 1).padStart(2, "0")}
                  {memory.date ? ` • ${memory.date}` : ""}
                </span>

                {memory.type === "image" ? (
                  <PolaroidCard
                    memory={memory}
                    index={index}
                    onSelect={setSelectedPhoto}
                  />
                ) : (
                  <VideoCard
                    memory={memory}
                    index={index}
                    onSelect={setSelectedVideo}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className={styles.emptyState}>
          <p style={{ margin: 0, fontWeight: 600 }}>
            Is filter mein abhi koi memory add nahi hui hai!
          </p>
          <p style={{ margin: "0.35rem 0 0", fontSize: "0.9rem" }}>
            Add photos or videos with this category inside{" "}
            <code>src/data/memories.ts</code>.
          </p>
        </div>
      )}

      {/* Lightbox & Video Viewer Modals */}
      <AnimatePresence>
        {selectedPhoto && (
          <PhotoLightbox
            photos={photoMemories.length > 0 ? photoMemories : [selectedPhoto]}
            activePhoto={selectedPhoto}
            onClose={() => setSelectedPhoto(null)}
            onSelectPhoto={setSelectedPhoto}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedVideo && (
          <VideoViewerModal
            memory={selectedVideo}
            onClose={() => setSelectedVideo(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
