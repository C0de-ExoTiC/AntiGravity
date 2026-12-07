"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function InsightsNavigation() {
    const pathname = usePathname();
    useEffect(() => {
        window.dispatchEvent(new Event("cxz-insights:navigation"));
    }, [pathname]);
    return null;
}
