"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { LeadProvider } from "@/components/lead/LeadContext";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LeadProvider>{children}</LeadProvider>
    </MotionConfig>
  );
}
