"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { io } from "socket.io-client"

// Define the CS2 game state types based on the GSI data structure
export interface CS2GameState {
  provider?: {
    name: string
    appid: number
    version: number
    steamid: string
    timestamp: number
  }
  map?: {
    mode: string
    name: string
    phase: string
    round: number
    team_ct: {
      score: number
      consecutive_round_losses: number
      timeouts_remaining: number
      matches_won_this_series: number
    }
    team_t: {
      score: number
      consecutive_round_losses: number
      timeouts_remaining: number
      matches_won_this_series: number
    }
    num_matches_to_win_series: number
    round_wins?: Record<string, string>
  }
  round?: {
    phase: string
    bomb?: string
    win_team?: string
  }
  player?: {
    steamid: string
    name: string
    team?: string
    activity: string
    observer_slot?: number
    match_stats?: {
      kills: number
      assists: number
      deaths: number
      mvps: number
      score: number
    }
    state?: {
      health: number
      armor: number
      helmet: boolean
      flashed: number
      smoked: number
      burning: number
      money: number
      round_kills: number
      round_killhs: number
      equip_value: number
    }
    weapons?: Record<
      string,
      {
        name: string
        paintkit: string
        type: string
        state: string
        ammo_clip?: number
        ammo_clip_max?: number
        ammo_reserve?: number
      }
    >
  }
  previously?: any
  added?: any
  auth?: {
    token: string
  }
}

interface GameStateContextType {
  gameState: CS2GameState
  isConnected: boolean
  lastUpdate: Date | null
}

const GameStateContext = createContext<GameStateContextType>({
  gameState: {},
  isConnected: false,
  lastUpdate: null,
})

export const useGameState = () => useContext(GameStateContext)

export function GameStateProvider({ children }: { children: ReactNode }) {
  const [socket, setSocket] = useState<any>(null)
  const [gameState, setGameState] = useState<CS2GameState>({})
  const [isConnected, setIsConnected] = useState(false)
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null)

  useEffect(() => {
    // Connect to the backend server
    const socketInstance = io(process.env.NEXT_PUBLIC_SOCKET_URL || "http://193.141.60.192:5000")

    socketInstance.on("connect", () => {
      console.log("Connected to server")
      setIsConnected(true)
    })

    socketInstance.on("disconnect", () => {
      console.log("Disconnected from server")
      setIsConnected(false)
    })

    socketInstance.on("gameStateUpdate", (data: CS2GameState) => {
      setGameState(data)
      setLastUpdate(new Date())
    })

    setSocket(socketInstance)

    return () => {
      socketInstance.disconnect()
    }
  }, [])

  return (
    <GameStateContext.Provider value={{ gameState, isConnected, lastUpdate }}>{children}</GameStateContext.Provider>
  )
}

