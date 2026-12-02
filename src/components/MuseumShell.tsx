"use client";

import React from "react";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MUSEUM_ROUTES, Navigation } from "./Navigation";
import styles from "./MuseumShell.module.css";

interface MuseumShellProps {
  currentHref: string;
  children: React.ReactNode;
}

export function MuseumShell({ currentHref, children }: MuseumShellProps) {
  const currentIndex = MUSEUM_ROUTES.findIndex((r) => r.href === currentHref);
  const prevRoute = currentIndex > 0 ? MUSEUM_ROUTES[currentIndex - 1] : null;
  const nextRoute =
    currentIndex >= 0 && currentIndex < MUSEUM_ROUTES.length - 1
      ? MUSEUM_ROUTES[currentIndex + 1]
      : null;

  return (
    <MotionConfig reducedMotion="user">
      <div className={styles.shellPage}>
        <Navigation />

        <motion.main
          className={styles.shellMain}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          {children}
        </motion.main>

        <div className={styles.pageTurnBar}>
          <div className={styles.pageTurnInner}>
            {prevRoute ? (
              <Link
                href={prevRoute.href}
                className="scrapbook-btn scrapbook-btn--secondary"
              >
                <ArrowLeft size={17} />
                <span>{prevRoute.shortTitle}</span>
              </Link>
            ) : (
              <span />
            )}

            <span className={styles.roomIndicator}>
              Page {currentIndex + 1} of {MUSEUM_ROUTES.length}
            </span>

            {nextRoute ? (
              <Link href={nextRoute.href} className="scrapbook-btn">
                <span>Next: {nextRoute.shortTitle}</span>
                <ArrowRight size={17} />
              </Link>
            ) : (
              <span />
            )}
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
