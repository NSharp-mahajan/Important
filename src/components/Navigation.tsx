"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Camera,
  Feather,
  Sparkles,
  StickyNote,
} from "lucide-react";
import styles from "./Navigation.module.css";

export interface MuseumRouteItem {
  href: string;
  label: string;
  shortTitle: string;
  step: number;
  icon?: React.ComponentType<{ size?: number }>;
}

export const MUSEUM_ROUTES: MuseumRouteItem[] = [
  { href: "/", label: "Cover", shortTitle: "Cover", step: 1 },
  { href: "/museum", label: "Museum", shortTitle: "Friendship Museum", step: 2, icon: Camera },
  { href: "/chapters", label: "Syllabus", shortTitle: "Six Chapters", step: 3, icon: BookOpen },
  { href: "/jar", label: "Note Jar", shortTitle: "Reminder Jar", step: 4, icon: StickyNote },
  { href: "/quiz", label: "Bestie Test", shortTitle: "Bestie Certification", step: 5, icon: Award },
  { href: "/sorry", label: "Serious Baat", shortTitle: "Honest Note", step: 6, icon: Feather },
  { href: "/ending", label: "Ending", shortTitle: "End of Museum", step: 7, icon: Sparkles },
];

export function Navigation() {
  const pathname = usePathname();
  const currentIndex = MUSEUM_ROUTES.findIndex((r) => r.href === pathname);
  const progressRatio =
    currentIndex >= 0 ? (currentIndex + 1) / MUSEUM_ROUTES.length : 1 / 7;

  return (
    <div className={styles.navWrapper}>
      <nav className={styles.navBar} aria-label="Museum Pages">
        <Link
          href="/"
          className={styles.brandBtn}
          title="Back to Scrapbook Cover"
        >
          <span>Triptuuuu&apos;s Museum</span>
        </Link>

        <div className={styles.linksScroll}>
          {MUSEUM_ROUTES.slice(1).map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navPill} ${
                  isActive ? styles.navPillActive : ""
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {Icon && <Icon size={14} />}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      <div className={styles.progressTrack} aria-hidden="true">
        <motion.div
          className={styles.progressFill}
          initial={false}
          animate={{ scaleX: progressRatio }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
