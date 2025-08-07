import { GameStateProvider } from "@/components/game-state-provider"
import Dashboard from "@/components/dashboard"

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-900 text-white">
      <GameStateProvider>
        <Dashboard />
      </GameStateProvider>
    </main>
  )
}

