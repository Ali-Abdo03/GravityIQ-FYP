export default function PositionMap({ role }) {
  const roles = ["Attacker", "Midfielder", "Defender", "Goalkeeper"]

  return (
    <div className="w-32 mx-auto flex flex-col gap-2 
                    bg-black rounded-lg p-2 border border-purple-800">
      {roles.map((r) => {
        const active = role === r
        return (
          <div
            key={r}
            className={`flex-1 flex items-center justify-center text-xs font-bold rounded-md
              ${active ? "bg-purple-500 text-neon-300" : "bg-purple-950 text-purple-400"}
              transition-colors`}
          >
            {r}
          </div>
        )
      })}
    </div>
  )
}
