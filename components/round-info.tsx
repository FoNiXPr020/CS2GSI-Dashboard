import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { CS2GameState } from "./game-state-provider"
import { Clock, Bomb, Trophy } from "lucide-react"

interface RoundInfoProps {
  roundData?: CS2GameState["round"]
  mapData?: CS2GameState["map"]
}

export function RoundInfo({ roundData, mapData }: RoundInfoProps) {
  if (!roundData) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Round Information</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-zinc-400">No round data available</p>
        </CardContent>
      </Card>
    )
  }

  const { phase, bomb, win_team } = roundData

  return (
    <Card className="bg-zinc-800 border-zinc-700">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2">
          <Clock className="text-amber-400" />
          Round {mapData?.round || 0}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-sm text-zinc-400">Phase</p>
            <p className="font-medium capitalize">{phase}</p>
          </div>

          {bomb && (
            <div>
              <p className="text-sm text-zinc-400">Bomb Status</p>
              <p className="font-medium flex items-center gap-1">
                <Bomb className="w-4 h-4 text-red-500" />
                <span className="capitalize">{bomb}</span>
              </p>
            </div>
          )}
        </div>

        {win_team && (
          <div className="mt-4 p-3 bg-zinc-700 rounded-md flex items-center gap-2">
            <Trophy className="text-amber-400" />
            <span>
              Round won by <span className={win_team === "CT" ? "text-blue-400" : "text-amber-400"}>{win_team}</span>
            </span>
          </div>
        )}

        {mapData?.round_wins && (
          <div className="mt-6">
            <p className="text-sm text-zinc-400 mb-2">Round History</p>
            <div className="flex gap-1 overflow-x-auto pb-2">
              {Object.entries(mapData.round_wins).map(([round, result]) => (
                <RoundResult key={round} result={result} />
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function RoundResult({ result }: { result: string }) {
  let bgColor = "bg-zinc-700"
  let label = "?"

  if (result.includes("ct_win")) {
    bgColor = "bg-blue-600"
    label = "CT"
  } else if (result.includes("t_win")) {
    bgColor = "bg-amber-600"
    label = "T"
  }

  return (
    <div className={`${bgColor} w-8 h-8 flex items-center justify-center rounded text-xs font-medium`}>{label}</div>
  )
}

