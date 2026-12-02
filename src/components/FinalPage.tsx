"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { RotateCcw, Sparkles } from "lucide-react";
import {
  CameraDoodle,
  FlowerDoodle,
  SmileyDoodle,
  StarDoodle,
} from "./Doodles";
import styles from "./FinalPage.module.css";

export function FinalPage() {
  return (
    <section
      id="ending"
      className={`museum-section ${styles.finalSection}`}
      aria-labelledby="ending-heading"
    >
      <div className="museum-container">
        <motion.div
          className={styles.closingCard}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <div className={styles.doodleStrip} aria-hidden="true">
            <motion.div
              animate={{ rotate: [-6, 6, -6] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <StarDoodle size={36} />
            </motion.div>
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <SmileyDoodle size={44} />
            </motion.div>
            <motion.div
              animate={{ rotate: [5, -5, 5] }}
              transition={{ duration: 4.3, repeat: Infinity, ease: "easeInOut" }}
            >
              <CameraDoodle size={42} />
            </motion.div>
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <FlowerDoodle size={36} />
            </motion.div>
          </div>

          <h2 id="ending-heading" className={styles.finalHeading}>
            End of the museum. Not the end of the bakwaas.
          </h2>

          <p className={styles.supportingText}>
            Thank you for being my partner in crime, study partner, food partner and unofficial tension-solving department.
          </p>

          <div className={styles.finalMessageBox}>
            <p className={styles.finalMessageText}>
              {"Take care of yourself, Triptuuuu.\nAnd remember, one rough patch doesn't erase a whole collection of good memories."}
            </p>
          </div>

          <div className={styles.stickerRow}>
            <span className={styles.finalSticker}>
              <Sparkles size={13} />
              <span>OFFICIAL BESTIE STICKER • NO REFUNDS, NO EXCHANGES</span>
            </span>
          </div>

          <Link href="/" className="scrapbook-btn">
            <RotateCcw size={17} />
            <span>Replay the scrapbook</span>
          </Link>
        </motion.div>

        <footer className={styles.footer}>
          <p className={styles.footerPrimary}>
            Handcrafted with code, memories and an unreasonable amount of best-friend nonsense.
          </p>
          <p className={styles.footerSecondary}>
            Made by your favourite irritating human — Natansh Mahajan.
          </p>
        </footer>
      </div>
    </section>
  );
}
