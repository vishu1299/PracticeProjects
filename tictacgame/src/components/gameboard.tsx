import { useEffect, useState } from "react";


function Gameboard() {

    
  const boardnum = Array(9).fill(null)
  
  const [board, setboard] = useState(boardnum)
  const [playerchance, setplayerchance] = useState('X')
  const [winner,setWinner] = useState(null)
    
  function setchance(Myindex: number) {
   
    if (board[Myindex] === null) {
      const newboard = [...board]
      newboard[Myindex] = playerchance
      setboard(newboard)
      setplayerchance(playerchance === 'X' ? 'O' : 'X')
    }
  }
  
  const winPatterns = [
  [0,1,2],
  [3,4,5],
  [6,7,8], 
  [0,3,6], 
  [1,4,7], 
  [2,5,8], 
  [0,4,8], 
  [2,4,6] 
  ];
  
  useEffect(() => {
    winPatterns.forEach((pattern) => {
      const [a, b, c] = pattern; // yai hamnai abb destructure kar liya 

      // agar hame yai a,b,c nahi lena to hame yai asai karna hoga  
      // useEffect(() => {
      //   winPatterns.forEach((pattern) => {
   // const [a, b, c] = pattern;
     //   if (board[pattern[0]] && board[pattern[0]] === board[pattern[1]] && board[pattern[0]] === board[pattern[2]]) {
     //     setWinner (board[pattern[0]])
  //   }
  // });
  // },[board])
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      setWinner ( board[a])    }
  });
  },[board])
  

  return (
    <div>
       {/* Game Board */}
        <div className="grid grid-cols-3 gap-4 bg-gray-800 p-6 rounded-lg">
          {board.map((val,index) => (
            <button
             disabled={winner !== null}
              key={index}
              onClick={()=> setchance(index)}
              className="w-24 h-24 bg-gray-500 hover:bg-gray-400 rounded-lg transition-colors duration-200 shadow-lg"
            >
            {val}
            </button>
          ))}
      </div>
      <h1 className={`text-red-400  ${winner === null ? "flex":"hidden"}`}>turn of {playerchance }</h1>
      <h1 className="text-3xl font-bold text-white">Winner is {winner}</h1>
      <button className="bg-white tetx-black border border-red-500 px-6 py-4" onClick={()=>{setboard(boardnum)}}>reset</button>
    </div>
  )
}

export default Gameboard


// import { useState, useEffect } from "react";


// function Gameboard({player,chance1}) {

//   const boardnum = Array(9).fill(null)
  
//   const [board, setboard] = useState(boardnum)
//   // const [playerchance, setplayerchance] = useState('X')
//   const [winner,setWinner] = useState(null)
    
//   function setchance(Myindex: number) {

//     if (board[Myindex] === null) {
//       const newboard = [...board]
//       newboard[Myindex] = chance1
//       setboard(newboard)
//       player();
//     }
//   }
  
//   const winPatterns = [
//   [0,1,2], // Row 1
//   [3,4,5], // Row 2
//   [6,7,8], // Row 3
//   [0,3,6], // Col 1
//   [1,4,7], // Col 2
//   [2,5,8], // Col 3
//   [0,4,8], // Diagonal 1
//   [2,4,6]  // Diagonal 2
//   ];

//   useEffect(() => {
//     winPatterns.forEach((pattern) => {
//       const [a, b, c] = pattern;
//       if (board[a] && board[a] === board[b] && board[a] === board[c]) {
//         setWinner(board[a])
//       }
//     });
//   }, [board]);

//   return (
//     <div>
//        {/* Game Board */}
//         <div className="grid grid-cols-3 gap-4 bg-gray-800 p-6 rounded-lg">
//           {board.map((val,index) => (
//             <button
//             //  disabled={!winner}
//               key={index}
//               onClick={()=> setchance(index)}
//               className="w-24 h-24 bg-gray-500 hover:bg-gray-400 rounded-lg transition-colors duration-200 shadow-lg"
//             >
//             {val}
//             </button>
//           ))}
//       </div>
//       <h1 className={`text-red-400  ${winner === null ? "flex":"hidden"}`}>turn of {chance1}</h1>
//       <h1 className="text-3xl font-bold text-white">Winner is {winner}</h1>
//       <button className="bg-white tetx-black border border-red-500 px-6 py-4" onClick={()=>{setboard(boardnum)}}>reset</button>
//     </div>
//   )
// }

// export default Gameboard

