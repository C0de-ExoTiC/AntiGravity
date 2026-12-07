"use client";

import { MotionConfig } from "framer-motion";

export function SiteMotion({ children }: { children: React.ReactNode }) {
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
