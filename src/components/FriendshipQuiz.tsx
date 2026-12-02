"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Award, CheckCircle2, RotateCcw } from "lucide-react";
import {
  QUIZ_QUESTIONS,
  QUIZ_RESULTS,
  type QuizOption,
} from "@/data/quiz";
import { StarDoodle } from "./Doodles";
import styles from "./FriendshipQuiz.module.css";

export function FriendshipQuiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<QuizOption | null>(null);
  const [totalScore, setTotalScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIdx];

  const handleSelectOption = (option: QuizOption) => {
    setSelectedOption(option);
  };

  const handleNext = () => {
    if (!selectedOption) return;
    const nextScore = totalScore + selectedOption.points;
    setTotalScore(nextScore);
    setSelectedOption(null);

    if (currentIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handleReplay = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setTotalScore(0);
    setIsFinished(false);
  };

  const resultTier =
    QUIZ_RESULTS.find((tier) => totalScore >= tier.minScore) ??
    QUIZ_RESULTS[QUIZ_RESULTS.length - 1];

  return (
    <section
      id="quiz"
      className="museum-section"
      aria-labelledby="quiz-heading"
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
            <Award size={14} />
            <span>Section 05 • Bestie Certification</span>
          </span>
          <h2 id="quiz-heading" className="section-title">
            How well do you know your favourite headache?
          </h2>
          <p className="section-subtitle">
            Five completely scientific questions to officially certify humari friendship.
          </p>
        </motion.div>

        <div className={styles.quizWrapper}>
          <AnimatePresence mode="wait">
            {!isFinished ? (
              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.26 }}
              >
                <div className={styles.quizTopBar}>
                  <span className={styles.questionCount}>
                    Question {currentIdx + 1} of {QUIZ_QUESTIONS.length}
                  </span>

                  <div className={styles.progressDots} aria-hidden="true">
                    {QUIZ_QUESTIONS.map((q, idx) => (
                      <span
                        key={q.id}
                        className={`${styles.progressStep} ${
                          idx < currentIdx
                            ? styles.progressStepDone
                            : idx === currentIdx
                              ? styles.progressStepCurrent
                              : ""
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <h3 className={styles.questionTitle}>
                  {currentQuestion.question}
                </h3>
                <p className={styles.questionSub}>{currentQuestion.subtitle}</p>

                <div className={styles.optionsList}>
                  {currentQuestion.options.map((opt) => {
                    const isSelected = selectedOption?.id === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectOption(opt)}
                        className={`${styles.optionBtn} ${
                          isSelected ? styles.optionBtnSelected : ""
                        }`}
                        aria-pressed={isSelected}
                      >
                        <span>{opt.label}</span>
                        {isSelected && <CheckCircle2 size={18} />}
                      </button>
                    );
                  })}
                </div>

                {selectedOption && (
                  <motion.div
                    className={styles.reactionBox}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <p className={styles.reactionText}>
                      {selectedOption.reaction}
                    </p>
                    <button
                      type="button"
                      className="scrapbook-btn"
                      onClick={handleNext}
                    >
                      <span>
                        {currentIdx + 1 < QUIZ_QUESTIONS.length
                          ? "Next Question"
                          : "See Certificate"}
                      </span>
                      <ArrowRight size={17} />
                    </button>
                  </motion.div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="quiz-result"
                className={styles.resultCard}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
              >
                <div className={styles.certificateFrame}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      marginBottom: "0.75rem",
                    }}
                  >
                    <StarDoodle size={44} />
                  </div>

                  <span className={styles.resultBadge}>
                    <Award size={14} />
                    <span>{resultTier.badge}</span>
                  </span>

                  <h3 className={styles.resultHeadline}>
                    {resultTier.subtitle}
                  </h3>
                  <p className={styles.resultSubTitle}>{resultTier.title}</p>
                  <p className={styles.resultVerdict}>{resultTier.verdict}</p>
                </div>

                <button
                  type="button"
                  className="scrapbook-btn"
                  onClick={handleReplay}
                >
                  <RotateCcw size={17} />
                  <span>Take the Test Again</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
