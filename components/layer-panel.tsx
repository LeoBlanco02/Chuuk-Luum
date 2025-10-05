"use client"

import { useState } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"

interface LayerPanelProps {
  onClose: () => void
}

export function LayerPanel({ onClose }: LayerPanelProps) {
  const [layers, setLayers] = useState({
    ndvi: true,
    fires: false,
    carbon: false,
    precip: false,
  })

  const toggleLayer = (key: keyof typeof layers) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="absolute right-4 bottom-[180px] w-[260px] bg-card border border-border rounded-2xl shadow-2xl p-4 z-50">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm text-muted-foreground font-medium">Capas del mapa</h4>
        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>
      <div className="space-y-2">
        <label className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/50 cursor-pointer">
          <Checkbox checked={layers.ndvi} onCheckedChange={() => toggleLayer("ndvi")} />
          <span className="text-sm">NDVI (verdor)</span>
        </label>
        <label className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/50 cursor-pointer">
          <Checkbox checked={layers.fires} onCheckedChange={() => toggleLayer("fires")} />
          <span className="text-sm">Puntos de calor (VIIRS)</span>
        </label>
        <label className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/50 cursor-pointer">
          <Checkbox checked={layers.carbon} onCheckedChange={() => toggleLayer("carbon")} />
          <span className="text-sm">Huella de carbono</span>
        </label>
        <label className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/50 cursor-pointer">
          <Checkbox checked={layers.precip} onCheckedChange={() => toggleLayer("precip")} />
          <span className="text-sm">Precipitación</span>
        </label>
      </div>
    </div>
  )
}
