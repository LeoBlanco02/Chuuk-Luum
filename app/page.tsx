"use client"

import { useEffect, useState } from "react"
import { SplashScreen } from "@/components/splash-screen"
import { MapScreen } from "@/components/map-screen"
import { CommunityScreen } from "@/components/community-screen"
import { AlertsScreen } from "@/components/alerts-screen"
import { BottomNav } from "@/components/bottom-nav"

type Screen = "map" | "community" | "alerts"

export default function Home() {
  const [showSplash, setShowSplash] = useState(true)
  const [activeScreen, setActiveScreen] = useState<Screen>("map")

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  if (showSplash) {
    return <SplashScreen />
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <div className="flex-1 overflow-hidden">
        {activeScreen === "map" && <MapScreen />}
        {activeScreen === "community" && <CommunityScreen />}
        {activeScreen === "alerts" && <AlertsScreen />}
      </div>
      <BottomNav activeScreen={activeScreen} onScreenChange={setActiveScreen} />
    </div>
  )
}
