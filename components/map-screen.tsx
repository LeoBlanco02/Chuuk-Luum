"use client";

import dynamic from "next/dynamic";
import MapView from "./MapView";

const MapView = dynamic(() => import("@/components/MapView"), {
  ssr: false,     // 👈 MUY IMPORTANTE
  loading: () => <div className="h-full w-full" />, // skeleton opcional
});

export function MapScreen() {
  return (
    <div className="h-full w-full">
      <MapView />
    </div>
  );
}
