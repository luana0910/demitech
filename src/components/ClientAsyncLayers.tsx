"use client";

import React from "react";
import dynamic from "next/dynamic";

const LazyScene3D = dynamic(
  () =>
    import("./Scene3DBackground").then((mod) => ({
      default: mod.Scene3DBackground,
    })),
  { ssr: false }
);

const LazyAIAdvisor = dynamic(
  () => import("./AIAdvisor").then((mod) => ({ default: mod.AIAdvisor })),
  { ssr: false }
);

export function ClientAsyncLayers({ showCopilot }: { showCopilot: boolean }) {
  return (
    <>
      <LazyScene3D />
      {showCopilot && <LazyAIAdvisor showCopilot={showCopilot} />}
    </>
  );
}

