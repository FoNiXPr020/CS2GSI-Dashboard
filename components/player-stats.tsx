import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { CS2GameState } from "./game-state-provider"
import { Shield, Skull, Award, Target, TrendingUp } from "lucide-react"

interface PlayerStatsProps {
  playerData?: CS2GameState["player"]
}

export function PlayerStats({ playerData }: PlayerStatsProps) {
  if (!playerData) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Player Stats</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-zinc-400">No player data available</p>
        </CardContent>
      </Card>
    )
  }

  const { name, match_stats, state, team, activity } = playerData

  return (
    <Card className="bg-zinc-800 border-zinc-700">
      <CardHeader className="pb-2">
        <CardTitle className="flex justify-between">
          <span>{name || "Unknown Player"}</span>
          {team && <Badge team={team} />}
        </CardTitle>
        <p className="text-sm text-zinc-400">
          Status: <span className="text-amber-400">{activity}</span>
        </p>
      </CardHeader>
      <CardContent>
        {match_stats && (
          <div className="grid grid-cols-2 gap-4 mb-4">
            <StatItem icon={<Skull />} label="Kills" value={match_stats.kills} />
            <StatItem icon={<Target />} label="Deaths" value={match_stats.deaths} />
            <StatItem icon={<Award />} label="Assists" value={match_stats.assists} />
            <StatItem icon={<TrendingUp />} label="Score" value={match_stats.score} />
          </div>
        )}

        {state && (
          <div className="space-y-3">
            <HealthBar health={state.health} />
            <ArmorBar armor={state.armor} helmet={state.helmet} />
            <div className="flex justify-between text-sm">
              <span className="text-zinc-400">Money:</span>
              <span className="text-green-400">${state.money}</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function Badge({ team }: { team: string }) {
  const bgColor = team === "CT" ? "bg-blue-600" : "bg-amber-600"

  return <span className={`${bgColor} px-2 py-0.5 rounded text-xs font-medium`}>{team}</span>
}

function StatItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="text-amber-400">{icon}</div>
      <div>
        <p className="text-xs text-zinc-400">{label}</p>
        <p className="font-medium">{value}</p>
      </div>
    </div>
  )
}

function HealthBar({ health }: { health: number }) {
  const getHealthColor = (health: number) => {
    if (health > 60) return "bg-green-500"
    if (health > 20) return "bg-amber-500"
    return "bg-red-500"
  }

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className="text-zinc-400">Health</span>
        <span>{health}%</span>
      </div>
      <div className="h-2 bg-zinc-700 rounded-full overflow-hidden">
        <div
          className={`h-full ${getHealthColor(health)} transition-all duration-300`}
          style={{ width: `${health}%` }}
        />
      </div>
    </div>
  )
}

function ArmorBar({ armor, helmet }: { armor: number; helmet: boolean }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className="flex items-center gap-1">
          <Shield className="w-3 h-3 text-blue-400" />
          <span className="text-zinc-400">Armor</span>
          {helmet && <span className="text-blue-400 text-xs">(Helmet)</span>}
        </span>
        <span>{armor}%</span>
      </div>
      <div className="h-2 bg-zinc-700 rounded-full overflow-hidden">
        <div className="h-full bg-blue-500 transition-all duration-300" style={{ width: `${armor}%` }} />
      </div>
    </div>
  )
}

