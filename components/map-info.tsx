import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { CS2GameState } from "./game-state-provider"
import { MapPin } from "lucide-react"

interface MapInfoProps {
  mapData?: CS2GameState["map"]
}

export function MapInfo({ mapData }: MapInfoProps) {
  if (!mapData) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Map Information</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-zinc-400">No map data available</p>
        </CardContent>
      </Card>
    )
  }

  const { name, mode, phase } = mapData

  const formatMapName = (name: string) => {
    return name
      .replace("de_", "")
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  }

  return (
    <Card className="bg-zinc-800 border-zinc-700">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2">
          <MapPin className="text-amber-400" />
          {formatMapName(name)}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-zinc-400">Game Mode</p>
            <p className="font-medium capitalize">{mode}</p>
          </div>
          <div>
            <p className="text-sm text-zinc-400">Phase</p>
            <p className="font-medium capitalize">{phase}</p>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex justify-between items-center mb-2">
            <TeamScore team="CT" score={mapData.team_ct.score} />
            <div className="text-zinc-500 text-sm">vs</div>
            <TeamScore team="T" score={mapData.team_t.score} />
          </div>

          <div className="h-2 bg-zinc-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-all duration-300"
              style={{
                width: `${calculateScorePercentage(mapData.team_ct.score, mapData.team_t.score)}%`,
              }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function TeamScore({ team, score }: { team: string; score: number }) {
  const teamColor = team === "CT" ? "text-blue-400" : "text-amber-400"

  return (
    <div className="flex flex-col items-center">
      <span className={`font-bold ${teamColor}`}>{team}</span>
      <span className="text-xl font-bold">{score}</span>
    </div>
  )
}

function calculateScorePercentage(ctScore: number, tScore: number): number {
  if (ctScore === 0 && tScore === 0) return 50
  const total = ctScore + tScore
  return Math.round((ctScore / total) * 100)
}

