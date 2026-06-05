import { useEffect, useRef } from "react";
import { useLocation } from "wouter";

import { trackPageview } from "@/lib/plausible";

/** Sends manual pageviews on client-side route changes (initial load handled by the script). */
export default function PlausibleAnalytics() {
  const [location] = useLocation();
  const isFirst = useRef(true);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }

    trackPageview(location || "/");
  }, [location]);

  return null;
}