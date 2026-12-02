"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import { FRIENDSHIP_CHAPTERS, type FriendshipChapter } from "@/data/chapters";
import {
  BooksDoodle,
  CoffeeCupDoodle,
  DramaMaskDoodle,
  LightbulbDoodle,
  NoodleBowlDoodle,
  SmileyDoodle,
} from "./Doodles";
import styles from "./FriendshipChapters.module.css";

function ChapterIllustration({ id }: { id: string }) {
  switch (id) {
    case "laughter":
      return (
        <motion.div
          animate={{ rotate: [-5, 6, -5], scale: [1, 1.06, 1] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <SmileyDoodle size={42} />
        </motion.div>
      );
    case "study":
      return (
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <BooksDoodle size={44} />
        </motion.div>
      );
    case "food":
      return (
        <motion.div
          animate={{ rotate: [-3, 3, -3], y: [0, -3, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <NoodleBowlDoodle size={44} />
        </motion.div>
      );
    case "tension":
      return (
        <motion.div
          animate={{ scale: [1, 1.09, 1], rotate: [0, 4, 0] }}
          transition={{ duration: 2.9, repeat: Infinity, ease: "easeInOut" }}
        >
          <LightbulbDoodle size={42} />
        </motion.div>
      );
    case "support":
      return (
        <motion.div
          animate={{ y: [0, -3, 0], rotate: [2, -2, 2] }}
          transition={{ duration: 4.1, repeat: Infinity, ease: "easeInOut" }}
        >
          <CoffeeCupDoodle size={42} />
        </motion.div>
      );
    default:
      return (
        <motion.div
          animate={{ rotate: [-6, 5, -6] }}
          transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut" }}
        >
          <DramaMaskDoodle size={42} />
        </motion.div>
      );
  }
}

function OptionalChapterMedia({ chapter }: { chapter: FriendshipChapter }) {
  const [hidden, setHidden] = useState(false);
  if (!chapter.mediaSrc || hidden) return null;

  return (
    <div className={styles.optionalMedia}>
      {chapter.mediaType === "video" ? (
        <video
          src={chapter.mediaSrc}
          controls
          preload="metadata"
          playsInline
          onError={() => setHidden(true)}
        />
      ) : (
        <img
          src={chapter.mediaSrc}
          alt={chapter.mediaCaption || chapter.department}
          loading="lazy"
          onError={() => setHidden(true)}
        />
      )}
      {chapter.mediaCaption && (
        <div className={styles.optionalCaption}>{chapter.mediaCaption}</div>
      )}
    </div>
  );
}

export function FriendshipChapters() {
  return (
    <section
      id="chapters"
      className={`museum-section ${styles.chaptersSection}`}
      aria-labelledby="chapters-heading"
    >
      <div className="museum-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker">
            <BookOpen size={14} />
            <span>Section 03 • Six Departments</span>
          </span>
          <h2 id="chapters-heading" className="section-title">
            Humari dosti ka complete syllabus.
          </h2>
          <p className="section-subtitle">
            Six unofficial departments jo bina kisi budget aur common sense ke 2+ saal se smoothly chal rahe hain.
          </p>
        </motion.div>

        <div className={styles.chaptersGrid}>
          {FRIENDSHIP_CHAPTERS.map((chapter, index) => (
            <motion.article
              key={chapter.id}
              className={`${styles.chapterCard} ${styles[`accent_${chapter.accent}`]}`}
              initial={{ opacity: 0, y: 24, rotate: index % 2 === 0 ? -0.6 : 0.6 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.25) }}
            >
              <div
                className={`washi-tape ${
                  index % 2 === 0 ? "washi-tape--sage" : "washi-tape--lavender"
                } ${styles.cardTape}`}
              />

              <div>
                <div className={styles.cardTop}>
                  <div className={styles.chapterMeta}>
                    <span className={styles.chapterNum}>
                      {chapter.chapterNumber}
                    </span>
                    <h3 className={styles.departmentTitle}>
                      {chapter.department}
                    </h3>
                  </div>

                  <div className={styles.doodleBadge} aria-hidden="true">
                    <ChapterIllustration id={chapter.id} />
                  </div>
                </div>

                <p className={styles.mainLine}>&ldquo;{chapter.line}&rdquo;</p>
                <p className={styles.detailText}>{chapter.detail}</p>

                <OptionalChapterMedia chapter={chapter} />
              </div>

              <div className={styles.cardBottom}>
                <span className={styles.stampBadge}>{chapter.stamp}</span>
                <span className={styles.chapterTag}>Approved by Bestie Dept.</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
