"use client";

import React, { useEffect } from "react";

export const LocomotiveScrollProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    let scrollInstance: any;

    const initLocomotive = async () => {
      const LocomotiveScroll = (await import("locomotive-scroll")).default;
      
      // Initializing with zero custom parameters defaults to highly optimized, responsive smooth scroll
      scrollInstance = new LocomotiveScroll();
    };

    initLocomotive();

    return () => {
      if (scrollInstance && typeof scrollInstance.destroy === "function") {
        scrollInstance.destroy();
      }
    };
  }, []);

  return <>{children}</>;
};
