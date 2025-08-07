"use client"

import { useGameState } from "./game-state-provider"
import { PlayerStats } from "./player-stats"
import { MapInfo } from "./map-info"
import { WeaponInfo } from "./weapon-info"
import { ConnectionStatus } from "./connection-status"
import { RoundInfo } from "./round-info"

export default function Dashboard() {
  const { gameState, isConnected, lastUpdate } = useGameState()

  return (
    <div className="container mx-auto p-4 space-y-6">
      <header className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-amber-400">CS2 Live Dashboard</h1>
        <ConnectionStatus isConnected={isConnected} lastUpdate={lastUpdate} />
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <MapInfo mapData={gameState.map} />
          <RoundInfo roundData={gameState.round} mapData={gameState.map} />
        </div>
        <div className="space-y-6">
          <PlayerStats playerData={gameState.player} />
          <WeaponInfo weaponData={gameState.player?.weapons} />
        </div>
      </div>
    </div>
  )
}

