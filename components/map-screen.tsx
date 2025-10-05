"use client";

import dynamic from "next/dynamic";
import MapViewSimple from "./MapViewSimple";
import MapView from "./MapView";

const MapViewSimple = dynamic(() => import("@/components/MapViewSimple"), {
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
