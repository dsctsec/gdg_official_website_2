"use client";
import React from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

const Loader = () => {
  return (
    <div
      role="status"
      aria-label="Loading GDG TSEC"
      className="fixed inset-0 z-[95] flex items-center justify-center w-full bg-paper playground-grid text-ink overflow-hidden"
    >
      <DotLottieReact
        src="https://lottie.host/eb4efa76-a1b5-4684-b820-0847764d5786/Tkv7oviplK.lottie"
        loop
        autoplay
        style={{ width: "min(92vw, 700px)", height: "min(92vw, 700px)" }}
      />
    </div>
  );
};

export default Loader;
