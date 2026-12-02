"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RefreshCw, Sparkles, StickyNote } from "lucide-react";
import { REMINDER_NOTES, type ReminderNote } from "@/data/notes";
import styles from "./NotesJar.module.css";

function JarIllustration({ isShaking }: { isShaking: boolean }) {
  return (
    <motion.svg
      width="210"
      height="245"
      viewBox="0 0 210 245"
      fill="none"
      animate={
        isShaking
          ? { rotate: [0, -6, 6, -4, 4, 0], scale: [1, 1.03, 1] }
          : { rotate: 0, scale: 1 }
      }
      transition={{ duration: 0.45 }}
      aria-hidden="true"
    >
      {/* Jar Lid */}
      <rect
        x="52"
        y="18"
        width="106"
        height="24"
        rx="8"
        fill="#F4B68C"
        stroke="#2A2521"
        strokeWidth="3"
      />
      <line x1="66" y1="18" x2="66" y2="42" stroke="#2A2521" strokeWidth="2" />
      <line x1="144" y1="18" x2="144" y2="42" stroke="#2A2521" strokeWidth="2" />
      <rect
        x="62"
        y="42"
        width="86"
        height="14"
        rx="4"
        fill="#FFF2BE"
        stroke="#2A2521"
        strokeWidth="2.8"
      />

      {/* Glass Body */}
      <path
        d="M48 64C48 58 53 56 59 56H151C157 56 162 58 162 64L172 90V208C172 220 162 228 150 228H60C48 228 38 220 38 208V90L48 64Z"
        fill="#FFFDF7"
        fillOpacity="0.92"
        stroke="#2A2521"
        strokeWidth="3.2"
      />

      {/* Folded colourful paper chits inside jar */}
      <rect
        x="56"
        y="165"
        width="44"
        height="24"
        rx="5"
        transform="rotate(-12 56 165)"
        fill="#FFF2BE"
        stroke="#2A2521"
        strokeWidth="2.2"
      />
      <rect
        x="102"
        y="172"
        width="48"
        height="24"
        rx="5"
        transform="rotate(9 102 172)"
        fill="#DCEADF"
        stroke="#2A2521"
        strokeWidth="2.2"
      />
      <rect
        x="72"
        y="142"
        width="46"
        height="24"
        rx="5"
        transform="rotate(7 72 142)"
        fill="#EBE5F5"
        stroke="#2A2521"
        strokeWidth="2.2"
      />
      <rect
        x="110"
        y="136"
        width="42"
        height="23"
        rx="5"
        transform="rotate(-14 110 136)"
        fill="#FDE4D2"
        stroke="#2A2521"
        strokeWidth="2.2"
      />
      <rect
        x="62"
        y="112"
        width="44"
        height="22"
        rx="5"
        transform="rotate(-7 62 112)"
        fill="#F7DDE2"
        stroke="#2A2521"
        strokeWidth="2.2"
      />
      <rect
        x="98"
        y="108"
        width="44"
        height="22"
        rx="5"
        transform="rotate(14 98 108)"
        fill="#FFF2BE"
        stroke="#2A2521"
        strokeWidth="2.2"
      />

      {/* Jar Label Sticker */}
      <rect
        x="56"
        y="104"
        width="98"
        height="54"
        rx="10"
        fill="#FFFDF7"
        stroke="#2A2521"
        strokeWidth="2.4"
      />
      <text
        x="105"
        y="128"
        textAnchor="middle"
        fill="#2A2521"
        fontSize="13"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        BESTIE JAR
      </text>
      <text
        x="105"
        y="146"
        textAnchor="middle"
        fill="#595048"
        fontSize="11"
        fontFamily="monospace"
      >
        15 NOTES
      </text>

      {/* Glass Shine */}
      <path
        d="M52 96V196"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.7"
      />
    </motion.svg>
  );
}

export function NotesJar() {
  const [currentNote, setCurrentNote] = useState<ReminderNote>(REMINDER_NOTES[0]);
  const [seenIds, setSeenIds] = useState<number[]>([REMINDER_NOTES[0].id]);
  const [isShaking, setIsShaking] = useState(false);

  const pickRandomNote = () => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 420);

    const unseen = REMINDER_NOTES.filter(
      (n) => !seenIds.includes(n.id) && n.id !== currentNote.id
    );
    const pool =
      unseen.length > 0
        ? unseen
        : REMINDER_NOTES.filter((n) => n.id !== currentNote.id);

    const chosen = pool[Math.floor(Math.random() * pool.length)];
    setCurrentNote(chosen);

    setSeenIds((prev) => {
      if (unseen.length === 0 && prev.length >= REMINDER_NOTES.length) {
        return [chosen.id];
      }
      return prev.includes(chosen.id) ? prev : [...prev, chosen.id];
    });
  };

  return (
    <section
      id="jar"
      className="museum-section"
      aria-labelledby="jar-heading"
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
            <StickyNote size={14} />
            <span>Section 04 • Emergency Reminder Jar</span>
          </span>
          <h2 id="jar-heading" className="section-title">
            Open whenever life gets boring.
          </h2>
          <p className="section-subtitle">
            15 tiny best-friend reminders packed into one jar. Tap the jar jab bhi mood off ho ya padhai se break chahiye.
          </p>
        </motion.div>

        <div className={styles.jarStage}>
          <div className={styles.jarColumn}>
            <button
              type="button"
              className={styles.jarButton}
              onClick={pickRandomNote}
              aria-label="Tap jar to pick a random best-friend reminder"
            >
              <JarIllustration isShaking={isShaking} />
            </button>
            <span className={styles.jarTapHint}>
              Tap the jar or button to draw a note
            </span>
          </div>

          <div className={styles.noteColumn}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentNote.id}
                className={`${styles.noteCard} ${styles[`tint_${currentNote.tint}`]}`}
                initial={{ opacity: 0, y: 18, rotate: -2, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, rotate: -0.5, scale: 1 }}
                exit={{ opacity: 0, y: -14, rotate: 2, scale: 0.96 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
              >
                <div className={styles.noteHeader}>
                  <span className={styles.noteTag}>
                    <Sparkles size={12} />
                    <span>{currentNote.tag}</span>
                  </span>
                  <span className={styles.noteNumber}>
                    Note #{String(currentNote.id).padStart(2, "0")} / 15
                  </span>
                </div>

                <p className={styles.noteText}>&ldquo;{currentNote.text}&rdquo;</p>

                <div className={styles.noteFooter}>
                  <span className={styles.seenCounter}>
                    Opened {seenIds.length} of {REMINDER_NOTES.length} notes in this round
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className={styles.actionsRow}>
              <button
                type="button"
                className="scrapbook-btn"
                onClick={pickRandomNote}
              >
                <RefreshCw size={17} />
                <span>Pick another reminder</span>
              </button>
            </div>

            <div className={styles.historyDots} aria-label="Read notes">
              {REMINDER_NOTES.map((note) => {
                const isActive = note.id === currentNote.id;
                const isSeen = seenIds.includes(note.id);
                return (
                  <button
                    key={note.id}
                    type="button"
                    onClick={() => {
                      setCurrentNote(note);
                      setSeenIds((prev) =>
                        prev.includes(note.id) ? prev : [...prev, note.id]
                      );
                    }}
                    className={`${styles.historyDot} ${
                      isActive ? styles.historyDotActive : ""
                    }`}
                    style={{ opacity: isSeen || isActive ? 1 : 0.45 }}
                    aria-label={`Open note ${note.id}`}
                  >
                    {note.id}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
