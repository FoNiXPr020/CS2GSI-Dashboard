import { Badge } from "@/components/ui/badge"
import { Clock } from "lucide-react"

interface ConnectionStatusProps {
  isConnected: boolean
  lastUpdate: Date | null
}

export function ConnectionStatus({ isConnected, lastUpdate }: ConnectionStatusProps) {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString()
  }

  return (
    <div className="flex items-center gap-4">
      <Badge variant={isConnected ? "default" : "destructive"} className="px-3 py-1">
        {isConnected ? "Connected" : "Disconnected"}
      </Badge>

      {lastUpdate && (
        <div className="flex items-center text-sm text-zinc-400">
          <Clock className="w-4 h-4 mr-1" />
          <span>Last update: {formatTime(lastUpdate)}</span>
        </div>
      )}
    </div>
  )
}

