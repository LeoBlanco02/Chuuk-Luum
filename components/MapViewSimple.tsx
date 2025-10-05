"use client";

import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function MapEVI8Day() {
  const date = "2025-02-13"; // Fecha válida en formato YYYY-MM-DD
  const layerId = "MODIS_Terra_EVI_8Day";
  const eviUrl = `https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/${layerId}/default/${date}/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg`;

  return (
    <div style={{ height: "100vh", width: "100%" }}>
      <MapContainer
        center={[20.97, -89.62]} // Mérida, Yucatán
        zoom={5}
        minZoom={1}
        maxZoom={9}
        style={{ height: "100%", width: "100%" }}
        zoomControl
      >
        <TileLayer
          url={eviUrl}
          attribution="Imagery © NASA GIBS — MODIS Terra EVI 8-Day"
          noWrap
        />
      </MapContainer>
    </div>
  );
}
