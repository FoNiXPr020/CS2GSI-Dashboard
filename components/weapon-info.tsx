import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { CS2GameState } from "./game-state-provider"
import { PenIcon as Gun } from "lucide-react"

interface WeaponInfoProps {
  weaponData?: CS2GameState["player"]["weapons"]
}

export function WeaponInfo({ weaponData }: WeaponInfoProps) {
  if (!weaponData) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Weapons</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-zinc-400">No weapon data available</p>
        </CardContent>
      </Card>
    )
  }

  const weapons = Object.values(weaponData)

  return (
    <Card className="bg-zinc-800 border-zinc-700">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2">
          <Gun className="text-amber-400" />
          Weapons
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {weapons.map((weapon, index) => (
            <WeaponItem key={index} weapon={weapon} />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function WeaponItem({ weapon }: { weapon: any }) {
  const formatWeaponName = (name: string) => {
    return name
      .replace("weapon_", "")
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  }

  const isActive = weapon.state === "active"

  return (
    <div className={`p-3 rounded-md ${isActive ? "bg-zinc-700" : "bg-zinc-800"} border border-zinc-700`}>
      <div className="flex justify-between items-center mb-1">
        <span className="font-medium">{formatWeaponName(weapon.name)}</span>
        <span className="text-xs text-zinc-400">{weapon.type}</span>
      </div>

      {weapon.ammo_clip !== undefined && (
        <div className="flex items-center gap-2 mt-2">
          <div className="text-xs text-zinc-400">Ammo</div>
          <div className="flex-1 h-1.5 bg-zinc-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-500"
              style={{
                width: `${(weapon.ammo_clip / weapon.ammo_clip_max) * 100}%`,
              }}
            />
          </div>
          <div className="text-xs font-mono">
            {weapon.ammo_clip}/{weapon.ammo_clip_max}
            {weapon.ammo_reserve !== undefined && <span className="text-zinc-500"> +{weapon.ammo_reserve}</span>}
          </div>
        </div>
      )}

      {isActive && <div className="mt-1 text-xs text-green-400">Active</div>}
    </div>
  )
}

