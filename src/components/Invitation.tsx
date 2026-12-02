"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";
import {
  CameraDoodle,
  CoffeeCupDoodle,
  FlowerDoodle,
  HeadphonesDoodle,
  PaperClipDoodle,
  SparkleDoodle,
  StarDoodle,
} from "./Doodles";
import styles from "./Invitation.module.css";

export function Invitation() {
  return (
    <section
      id="invitation"
      className={styles.heroSection}
      aria-label="The Chaotic Invitation"
    >
      {/* Subtle floating doodles */}
      <div className={styles.doodleLayer} aria-hidden="true">
        <motion.div
          className={styles.floatingStarTopLeft}
          animate={{ y: [0, -8, 0], rotate: [-4, 6, -4] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <StarDoodle size={42} />
        </motion.div>

        <motion.div
          className={styles.floatingCoffeeTopRight}
          animate={{ y: [0, 7, 0], rotate: [5, -3, 5] }}
          transition={{ duration: 6.1, repeat: Infinity, ease: "easeInOut" }}
        >
          <CoffeeCupDoodle size={48} />
        </motion.div>

        <motion.div
          className={styles.floatingSparkleMidLeft}
          animate={{ y: [0, 8, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <SparkleDoodle size={34} />
        </motion.div>

        <motion.div
          className={styles.floatingHeadphonesBottomRight}
          animate={{ y: [0, -7, 0], rotate: [-6, 4, -6] }}
          transition={{ duration: 5.7, repeat: Infinity, ease: "easeInOut" }}
        >
          <HeadphonesDoodle size={46} />
        </motion.div>
      </div>

      {/* Animated Scrapbook Cover */}
      <div className={styles.scrapbookCoverWrapper}>
        <motion.div
          className={styles.scrapbookCover}
          initial={{ opacity: 0, y: 28, rotate: -1.5, scale: 0.96 }}
          animate={{
            opacity: 1,
            y: 0,
            rotate: -0.5,
            scale: 1,
          }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={`washi-tape ${styles.topTapeLeft}`} />
          <div className={`washi-tape washi-tape--sage ${styles.topTapeRight}`} />

          {/* Spine Rings */}
          <div className={styles.spineBinding} aria-hidden="true">
            {Array.from({ length: 7 }).map((_, idx) => (
              <span key={idx} className={styles.spineRing} />
            ))}
          </div>

          {/* Camera Sticker */}
          <motion.div
            className={styles.cameraSticker}
            whileHover={{ rotate: 2, scale: 1.06 }}
            transition={{ type: "spring", stiffness: 260, damping: 16 }}
          >
            <CameraDoodle size={36} />
            <span className={styles.cameraTag}>Page 01 / 07</span>
          </motion.div>

          {/* Paper Clip */}
          <div className={styles.paperClipCorner} aria-hidden="true">
            <PaperClipDoodle size={32} />
          </div>

          {/* Museum Header Tag */}
          <div className={styles.museumBadge}>
            <BookOpen size={14} />
            <span>The Unofficial Museum of Our Friendship</span>
          </div>

          <h1 className={styles.coverTitle}>OYYYY TRIPTUUUU!</h1>

          <p className={styles.coverSubtitle}>
            Madam, tere liye kuch banaya hai. Haan haan, coding ke alawa bhi kaam karta hoon.
          </p>

          <div className={styles.supportingBox}>
            <p className={styles.supportingText}>
              Bas 2 minute de. No assignments, no padhai, no tension. Aaj sirf humari bakwaas.
            </p>
          </div>

          <div className={styles.ctaRow}>
            <Link href="/museum" className="scrapbook-btn">
              <span>Chal, dekhte hain kya hai</span>
              <ArrowRight size={19} />
            </Link>

            <span className={styles.ctaNote}>
              (Best experienced with zero seriousness)
            </span>
          </div>

          <div className={styles.flowerSticker} aria-hidden="true">
            <FlowerDoodle size={36} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
