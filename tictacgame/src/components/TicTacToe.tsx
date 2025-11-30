import Gameboard from "./gameboard";
import Playercomp from "./playercomp";

export default function TicTacToe() {
  
  return (
    <div className="min-h-screen bg-yellow-400 flex flex-col items-center justify-center p-4">
      {/* Mini Board Preview */}

      {/* Title */}
      <h1 className="text-5xl font-black text-gray-900 mb-12">Tic-Tac-Toe</h1>

      {/* Main Container */}
      <div className="bg-gray-900 rounded-lg p-8 max-w-2xl w-full">
        {/* Player Info Section */}
        <div className="flex justify-between items-center mb-12 gap-4">
          {/* Player 1 */}
          <div className="flex-1 flex items-center gap-2">
            <Playercomp name="MAX" symbol="X" />
          </div>
          <div className="flex-1 flex items-center gap-2">
            <Playercomp name="sunny" symbol="O" />

          </div>
        </div>
<Gameboard/>
       
      </div>
    </div>
  )
}


// import { useState } from "react";
// import Gameboard from "./gameboard";
// import Playercomp from "./playercomp";

// export default function TicTacToe() {

//   const [playerchance, setplayerchance] = useState('X')
  
//   function changePlayer () {
//     setplayerchance(playerchance === 'X' ? 'O' : 'X')
//   }
  
//   return (
//     <div className="min-h-screen bg-yellow-400 flex flex-col items-center justify-center p-4">
//       {/* Mini Board Preview */}

//       {/* Title */}
//       <h1 className="text-5xl font-black text-gray-900 mb-12">Tic-Tac-Toe</h1>

//       {/* Main Container */}
//       <div className="bg-gray-900 rounded-lg p-8 max-w-2xl w-full">
//         {/* Player Info Section */}
//         <div className="flex justify-between items-center mb-12 gap-4">
//           {/* Player 1 */}
//           <div className="flex-1 flex items-center gap-2">
//             <Playercomp name="MAX" symbol="X" />
//           </div>
//           <div className="flex-1 flex items-center gap-2">
//             <Playercomp name="sunny" symbol="O" />

//           </div>
//         </div>
//         <Gameboard player={changePlayer} chance1={playerchance}  />
       
//       </div>
//     </div>
//   )
// }


