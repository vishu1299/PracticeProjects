import { useState } from "react"

function Playercomp({ name, symbol }: { name: string; symbol: string }) {
    
  const [isEdit, setIsEdit] = useState(false)
  const [playerName, setPlayerName] = useState(name)

  return (
    <>
      <div className="flex-1 flex items-center gap-2">
        {isEdit ? (
          <input
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            type="text"
            required
            className="border-2 border-yellow-400 px-4 py-2 rounded text-yellow-400 font-bold text-sm bg-gray-800"
          />
        ) : (
          <div  className="border-2 border-yellow-400 px-4 py-2 rounded text-yellow-400 font-bold text-sm">
            {playerName}
          </div>
        )}
        <div className="border-2 border-yellow-400 px-4 py-2 rounded text-yellow-400 font-bold text-lg">
          {symbol}
        </div>
        <button
          onClick={() => setIsEdit(!isEdit)}
          className="text-gray-400 hover:text-gray-200 text-sm font-semibold"
        >
          {isEdit ? "Save" : "Edit"}
        </button>
      </div>
    </>
  )
}

export default Playercomp
