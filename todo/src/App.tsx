// import { useState } from "react"

// function App() {

//   const [todo, settodo] = useState("")
//   const [todoarr, settodoarr] = useState([])
//   const [edititem, setitem] = useState("")
//   const [Myindex, setindex] = useState<number | null>(null);

  
//   function addTodo() {
//     if (todo !== "") { 
//       settodoarr((prev)=>[...prev,todo])
//       settodo("")   
//     }
//   }
//   function EnterData(e) {
//     if (e.key === "Enter") {
//       addTodo()
//    }
//  }

//   function deleteTodo(myIndex:number) {
//     const newTodo = todoarr.filter((_, i) => i !== myIndex)
//     settodoarr(newTodo)
//   }

 
//   return (
//     <div>
//       <h1 className="text-3xl font-bold">todo</h1>
//       <input onChange={(e)=>{settodo(e.target.value)}} onKeyDown={EnterData} type="text" className="border border-black" placeholder="add todo" value={todo} />
//       <button onClick={addTodo}>add</button>

//       <div className="">{todoarr.map((item, index) => (
//         <div key={index}>
//           {todoedit !== "edit" ? <input onChange={(e)=>{setitem(e.target.value)}} type="text" value={item}/> : <h1>{item}</h1> }
//         {/* <h1 >{item} </h1> */}
//           <button onClick={() => { deleteTodo(index) }} className="border-red">delete</button>
          
//            {Myindex === index ? (
//               <button onClick={() => saveEdit(index)}>Save</button>
//             ) : (
//               <button onClick={() => startEdit(index, item)}>Edit</button>
//             )}
//           {/* <button onClick={() => { editTodo(item,index) }} className="border-red">{todoedit}</button> */}
//         </div>
//       ))}</div>

//       <button onClick={() => { settodoarr([]) }}>reset</button>
    
//     </div>
//   )
// }

// export default App

