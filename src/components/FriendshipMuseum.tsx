"use client";

import React from "react";
import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import { CameraDoodle } from "./Doodles";
import { MemoryGallery } from "./MemoryGallery";
import styles from "./FriendshipMuseum.module.css";

export function FriendshipMuseum() {
  return (
    <section
      id="museum"
      className="museum-section"
      aria-labelledby="museum-heading"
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
            <Camera size={14} />
            <span>Section 02 • Memory Wing</span>
          </span>
          <h2 id="museum-heading" className="section-title">
            Welcome to the museum of our unnecessary drama.
          </h2>
          <p className="section-subtitle">
            1 year of friendship, unlimited nonsense and countless memories + naa bhulne vaali laraai.
          </p>
        </motion.div>

        <motion.div
          className={styles.museumBanner}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <div className={styles.bannerLeft}>
            <CameraDoodle size={38} />
            <span>
              <strong>Curator&apos;s Note:</strong> Click any Polaroid to zoom in or any film strip to play the clip.
            </span>
          </div>
          <span className={styles.bannerPathHint}>
            Editable in src/data/memories.ts
          </span>
        </motion.div>

        <MemoryGallery />
      </div>
    </section>
  );
}
