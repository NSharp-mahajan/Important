"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { Invitation } from "@/components/Invitation";

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <main>
        <Invitation />
      </main>
    </MotionConfig>
  );
}
