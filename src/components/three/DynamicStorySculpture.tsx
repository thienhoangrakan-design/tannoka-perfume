"use client";

import dynamic from "next/dynamic";
import type { MutableRefObject } from "react";

const StorySculptureCanvas = dynamic(() => import("./StorySculptureCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(212,163,115,0.22)_0%,rgba(10,10,12,0)_70%)] blur-xl animate-pulse" />
    </div>
  ),
});

export default function DynamicStorySculpture({
  scrollProgressRef,
}: {
  scrollProgressRef: MutableRefObject<number>;
}) {
  return <StorySculptureCanvas scrollProgressRef={scrollProgressRef} />;
}
