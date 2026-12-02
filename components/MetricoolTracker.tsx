"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    beTracker?: {
      t: (options: { hash: string }) => void;
    };
  }
}

const METRICOOL_HASH = "d9638f14c70ef35c63ebb3a26210b18f";

export default function MetricoolTracker() {
  const pathname = usePathname();
  const [scriptReady, setScriptReady] = useState(false);
  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    if (!scriptReady || !window.beTracker) return;
    if (lastTrackedPath.current === pathname) return;

    lastTrackedPath.current = pathname;
    window.beTracker.t({ hash: METRICOOL_HASH });
  }, [scriptReady, pathname]);

  return (
    <Script
      id="metricool-tracker"
      src="https://tracker.metricool.com/resources/be.js"
      strategy="afterInteractive"
      onReady={() => setScriptReady(true)}
    />
  );
}
