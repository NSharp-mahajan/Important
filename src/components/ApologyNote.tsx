"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Feather, MailOpen, Sparkles } from "lucide-react";
import { APOLOGY_LETTER } from "@/data/letter";
import { CoffeeCupDoodle, PaperClipDoodle } from "./Doodles";
import styles from "./ApologyNote.module.css";

export function ApologyNote() {
  const [isUnfolded, setIsUnfolded] = useState(true);

  return (
    <section
      id="sorry"
      className={`museum-section ${styles.sorrySection}`}
      aria-labelledby="sorry-heading"
    >
      <div className="museum-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker">
            <Feather size={14} />
            <span>Room 06 • Honest Corner</span>
          </span>
          <h2 id="sorry-heading" className="section-title">
            {APOLOGY_LETTER.heading}
          </h2>
          <p className="section-subtitle">{APOLOGY_LETTER.subheading}</p>
        </motion.div>

        <div className={styles.notebookWrapper}>
          <motion.div
            className={styles.notebookPage}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <div className={styles.binderHoles} aria-hidden="true">
              {Array.from({ length: 8 }).map((_, i) => (
                <span key={i} className={styles.binderHole} />
              ))}
            </div>

            <div className={styles.paperClipTop} aria-hidden="true">
              <PaperClipDoodle size={34} />
            </div>

            <div className={styles.noteTopMeta}>
              <span className={styles.dateTag}>{APOLOGY_LETTER.dateLabel}</span>
              <button
                type="button"
                className={styles.toggleFoldBtn}
                onClick={() => setIsUnfolded((prev) => !prev)}
              >
                <MailOpen size={14} />
                <span>{isUnfolded ? "Fold page" : "Unfold page"}</span>
              </button>
            </div>

            <AnimatePresence mode="wait">
              {isUnfolded ? (
                <motion.div
                  key="unfolded"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className={styles.letterBody}>
                    {APOLOGY_LETTER.paragraphs.map((para, index) => (
                      <motion.p
                        key={index}
                        className={styles.letterParagraph}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.3,
                          delay: Math.min(index * 0.03, 0.25),
                        }}
                      >
                        {para}
                      </motion.p>
                    ))}
                  </div>

                  <p className={styles.signOff}>— {APOLOGY_LETTER.signOff}</p>

                  <div className={styles.psSticky}>
                    <p className={styles.psText}>{APOLOGY_LETTER.psNote}</p>
                  </div>

                  <motion.div
                    className={styles.highlightedCallout}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                  >
                    <span className={styles.highlightBadge}>
                      <Sparkles size={12} />
                      <span>Real Talk • Dil Se</span>
                    </span>
                    <div className={styles.highlightLines}>
                      {APOLOGY_LETTER.highlightedLines.map((line, i) => (
                        <p key={i} className={styles.highlightLine}>
                          <span
                            className={
                              i === APOLOGY_LETTER.highlightedLines.length - 1
                                ? styles.highlightEmphasis
                                : undefined
                            }
                          >
                            {line}
                          </span>
                        </p>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div
                  key="folded"
                  className={styles.foldedCover}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      marginBottom: "0.75rem",
                    }}
                  >
                    <CoffeeCupDoodle size={46} />
                  </div>
                  <p className={styles.foldedPrompt}>
                    Page folded — unfold whenever you feel like reading it again.
                  </p>
                  <button
                    type="button"
                    className="scrapbook-btn"
                    onClick={() => setIsUnfolded(true)}
                  >
                    <MailOpen size={17} />
                    <span>Unfold Note</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
