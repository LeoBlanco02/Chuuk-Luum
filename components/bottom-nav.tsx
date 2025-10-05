"use client"

import { Globe, Users, Bell } from "lucide-react"

type Screen = "map" | "community" | "alerts"

interface BottomNavProps {
  activeScreen: Screen
  onScreenChange: (screen: Screen) => void
}

export function BottomNav({ activeScreen, onScreenChange }: BottomNavProps) {
  const tabs = [
    { id: "map" as Screen, label: "Mapa", icon: Globe },
    { id: "community" as Screen, label: "Comunidad", icon: Users },
    { id: "alerts" as Screen, label: "Alertas", icon: Bell },
  ]

  return (
    <nav className="h-[70px] bg-[#0f2026] border-t border-[#1a353c] grid grid-cols-3">
      {tabs.map((tab) => {
        const Icon = tab.icon
        const isActive = activeScreen === tab.id
        return (
          <button
            key={tab.id}
            onClick={() => onScreenChange(tab.id)}
            className={`flex flex-col items-center justify-center gap-1 transition-colors ${
              isActive ? "text-primary" : "text-muted-foreground"
            }`}
          >
            <Icon className="w-6 h-6" />
            <span className="text-xs">{tab.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
