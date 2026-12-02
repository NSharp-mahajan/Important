"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Film,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import type { MemoryItem } from "@/data/memories";
import styles from "./VideoCard.module.css";

interface VideoCardProps {
  memory: MemoryItem;
  index: number;
  onSelect: (memory: MemoryItem) => void;
}

export function VideoCard({ memory, index, onSelect }: VideoCardProps) {
  const [hasError, setHasError] = useState(false);
  const [detectedDuration, setDetectedDuration] = useState<string | null>(null);
  const badgeDuration = memory.duration || detectedDuration;

  return (
    <motion.button
      type="button"
      className={styles.filmCard}
      onClick={() => onSelect(memory)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.25) }}
      aria-label={`Open video memory: ${memory.caption}`}
    >
      {/* Top 35mm Film Sprockets */}
      <div className={styles.sprocketRow} aria-hidden="true">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className={styles.sprocketHole} />
        ))}
      </div>

      <div className={styles.frameArea}>
        {!hasError ? (
          memory.poster ? (
            <img
              src={memory.poster}
              alt={memory.caption}
              className={styles.previewMedia}
              loading="lazy"
              onError={() => setHasError(true)}
            />
          ) : (
            <video
              src={memory.src}
              preload="metadata"
              muted
              playsInline
              className={styles.previewMedia}
              onLoadedMetadata={(e) => {
                const dur = e.currentTarget.duration;
                if (Number.isFinite(dur) && dur > 0) {
                  setDetectedDuration(formatSeconds(dur));
                }
              }}
              onError={() => setHasError(true)}
            />
          )
        ) : (
          <div className={styles.fallbackFrame}>
            <Film size={28} />
            <p className={styles.fallbackHint}>Video reel ready — drop file at:</p>
            <code className={styles.fallbackPath}>public{memory.src}</code>
          </div>
        )}

        <div className={styles.playOverlay}>
          <span className={styles.playButtonCircle} aria-hidden="true">
            <Play size={22} fill="currentColor" />
          </span>
        </div>

        <span className={styles.filmTag}>
          <Film size={12} />
          <span>VIDEO CLIP</span>
        </span>

        {badgeDuration && (
          <span className={styles.durationBadge}>{badgeDuration}</span>
        )}
      </div>

      <div className={styles.cardBody}>
        <p className={styles.caption}>{memory.caption}</p>
        <div className={styles.metaRow}>
          <span className={styles.dateText}>{memory.date || "Museum Reel"}</span>
          {memory.category && <span>#{memory.category}</span>}
        </div>
        {memory.description && (
          <p className={styles.description}>{memory.description}</p>
        )}
      </div>

      {/* Bottom 35mm Film Sprockets */}
      <div
        className={`${styles.sprocketRow} ${styles.sprocketRowBottom}`}
        aria-hidden="true"
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className={styles.sprocketHole} />
        ))}
      </div>
    </motion.button>
  );
}

interface VideoViewerModalProps {
  memory: MemoryItem | null;
  onClose: () => void;
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const mins = Math.floor(sec / 60);
  const rem = Math.floor(sec % 60);
  return `${mins}:${rem.toString().padStart(2, "0")}`;
}

export function VideoViewerModal({ memory, onClose }: VideoViewerModalProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [videoMissing, setVideoMissing] = useState(false);

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setVideoMissing(false);
  }, [memory?.id]);

  useEffect(() => {
    if (!memory) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [memory, onClose]);

  if (!memory) return null;

  const togglePlay = async () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      try {
        await el.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !isMuted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setVolume(val);
    const el = videoRef.current;
    if (el) {
      el.volume = val;
      el.muted = val === 0;
      setIsMuted(val === 0);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = Number(e.target.value);
    setCurrentTime(next);
    if (videoRef.current) {
      videoRef.current.currentTime = next;
    }
  };

  const handleFullscreen = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.requestFullscreen) {
      void el.requestFullscreen();
    }
  };

  return (
    <motion.div
      className={styles.modalBackdrop}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Video viewer: ${memory.caption}`}
    >
      <motion.div
        className={styles.modalPanel}
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ duration: 0.22 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.modalHeader}>
          <div>
            <h3 className={styles.modalTitle}>{memory.caption}</h3>
            {memory.date && (
              <span className={styles.modalDate}>{memory.date}</span>
            )}
          </div>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close video viewer"
          >
            <X size={20} />
          </button>
        </div>

        <div className={styles.playerStage}>
          {!videoMissing ? (
            <>
              <video
                ref={videoRef}
                src={memory.src}
                poster={memory.poster}
                controls
                playsInline
                preload="metadata"
                className={styles.videoElement}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                onError={() => setVideoMissing(true)}
              />
              <div className={styles.customControls}>
                <button
                  type="button"
                  className={styles.controlBtn}
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                >
                  {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                </button>

                <input
                  type="range"
                  min={0}
                  max={duration || 0}
                  step={0.1}
                  value={currentTime}
                  onChange={handleSeek}
                  className={styles.progressRange}
                  aria-label="Seek video timeline"
                />

                <span className={styles.timeLabel}>
                  {formatSeconds(currentTime)} / {formatSeconds(duration)}
                </span>

                <div className={styles.volumeBox}>
                  <button
                    type="button"
                    className={styles.controlBtn}
                    onClick={toggleMute}
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                  >
                    {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className={styles.volumeRange}
                    aria-label="Video volume"
                  />
                </div>

                <button
                  type="button"
                  className={styles.controlBtn}
                  onClick={handleFullscreen}
                  aria-label="Fullscreen video"
                >
                  <Maximize2 size={16} />
                </button>
              </div>
            </>
          ) : (
            <div className={styles.modalMissingBox}>
              <Film size={40} style={{ margin: "0 auto 0.75rem" }} />
              <p style={{ margin: "0 0 0.5rem", fontWeight: 600 }}>
                Video file not added yet!
              </p>
              <p className={styles.fallbackHint} style={{ marginBottom: "0.75rem" }}>
                Put your real MP4 clip at:
              </p>
              <code className={styles.fallbackPath}>public{memory.src}</code>
            </div>
          )}
        </div>

        {memory.description && (
          <p className={styles.modalDescription}>{memory.description}</p>
        )}
      </motion.div>
    </motion.div>
  );
}
