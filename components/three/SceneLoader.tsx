"use client";

import dynamic from "next/dynamic";

// The 3D scene loads in the browser only, so the page text stays fast and crawlable.
const Scene = dynamic(() => import("./Scene"), { ssr: false });

export default function SceneLoader() {
  return <Scene />;
}
