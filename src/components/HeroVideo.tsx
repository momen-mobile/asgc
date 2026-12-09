"use client";

import React, { useEffect, useState } from "react";

export function HeroVideo({
  videoSrc,
  posterSrc,
}: {
  videoSrc: string;
  posterSrc: string;
}) {
  const [loadVideo, setLoadVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const conn = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    if (conn?.saveData) return;

    const trigger = () => setLoadVideo(true);
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(trigger, { timeout: 600 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(trigger, 150);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <img
        src={posterSrc}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45"
      />
      {loadVideo && (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onCanPlay={() => setVideoReady(true)}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            videoReady ? "opacity-45" : "opacity-0"
          }`}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      )}
    </>
  );
}
