"use client";

import { useEffect } from "react";

// Vendor scripts from the Mortar theme, loaded in dependency order.
// gsap is placed before its plugins (ScrollTrigger/ScrollSmoother/DrawSVG),
// and custom.js runs last so all plugins are available when it initializes.
const VENDOR_SCRIPTS = [
  "/assets/js/jquery-3.7.1.min.js",
  "/assets/js/bootstrap.min.js",
  "/assets/js/popper.min.js",
  "/assets/js/swiper-bundle.min.js",
  "/assets/js/wow.min.js",
  "/assets/js/gsap.min.js",
  "/assets/js/ScrollTrigger.min.js",
  "/assets/js/ScrollSmoother.min.js",
  "/assets/js/DrawSVGPlugin3.min.js",
  "/assets/js/custom.js",
];

declare global {
  interface Window {
    __mortarScriptsLoaded?: boolean;
  }
}

export default function Scripts() {
  useEffect(() => {
    if (window.__mortarScriptsLoaded) return;
    window.__mortarScriptsLoaded = true;

    // Insert sequentially. async=false on programmatically created scripts
    // guarantees in-order execution.
    for (const src of VENDOR_SCRIPTS) {
      const s = document.createElement("script");
      s.src = src;
      s.async = false;
      s.defer = false;
      document.body.appendChild(s);
    }
  }, []);

  return null;
}
