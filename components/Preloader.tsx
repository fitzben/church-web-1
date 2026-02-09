"use client";

import { useEffect, useRef } from "react";

export default function Preloader() {
  const preloaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const preloader = preloaderRef.current;
    if (!preloader) return;

    const hidePreloader = () => {
      preloader.style.opacity = "0";
      preloader.style.visibility = "hidden";
      preloader.style.transition = "opacity 0.5s";
      setTimeout(() => {
        preloader.style.display = "none";
      }, 500);
    };

    const canvas = preloader.querySelector(".progress-bar") as HTMLCanvasElement;
    const ctx = canvas?.getContext("2d");

    if (canvas && ctx) {
      let progress = 0;
      const interval = setInterval(() => {
        progress += 2;
        if (progress >= 100) {
          clearInterval(interval);
          hidePreloader();
          return;
        }
        const angle = (progress / 100) * 2 * Math.PI - Math.PI / 2;
        ctx.clearRect(0, 0, 200, 200);
        ctx.beginPath();
        ctx.arc(100, 100, 90, -Math.PI / 2, angle);
        ctx.strokeStyle = "#FFC107";
        ctx.lineWidth = 4;
        ctx.stroke();
      }, 20);
      return () => clearInterval(interval);
    } else {
      // Fallback: sembunyikan preloader setelah ~1.5 detik
      const fallback = setTimeout(hidePreloader, 1500);
      return () => clearTimeout(fallback);
    }
  }, []);

  return (
    <div className="preloader" id="preloader" ref={preloaderRef}>
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="none" version="1.1">
        <path d="M0,0 C305.333333,0 625.333333,0 960,0 C1294.66667,0 1614.66667,0 1920,0 L1920,1080 C1614.66667,1080 1294.66667,1080 960,1080 C625.333333,1080 305.333333,1080 0,1080 L0,0 Z" />
      </svg>
      <div className="inner">
        <canvas className="progress-bar" id="progress-bar" width={200} height={200} />
        <figure>
          <img src="https://via.placeholder.com/85x110" alt="Loading" />
        </figure>
        <small>Loading</small>
      </div>
    </div>
  );
}
