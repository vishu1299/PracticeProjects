import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {

  const [todoValue, setTodoValue] = useState('')
  const [FinalTodo, setFinalTodo] = useState([])

  

  function AddTodo() {
    if (todoValue !== "") {
      const copy = [...FinalTodo, todoValue]
      setFinalTodo(copy)
      setTodoValue("")
    } 
  }

  function clickEnter(e) {
    if (e.key === "Enter") {
      AddTodo()
    }
  }

  function DeleteTodo(Myindex: number) {
  const updatedTodos = FinalTodo.filter((_, i) => i !== Myindex);
    setFinalTodo(updatedTodos);
  }
  


  return (
    <div className="bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50 min-h-screen p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-2">My Tasks</h1>
          <p className="text-gray-600">Keep track of your daily goals</p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          {/* Input Section */}
          <div className="mb-6">
            <div className="flex gap-3">
              <input
                type="text"
                value={todoValue}
                onChange={(e) => setTodoValue(e.target.value)}
                onKeyDown={clickEnter}
                placeholder="What needs to be done?"
                className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-500 transition-colors"
              />
              <button onClick={AddTodo} className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
                Add Task
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {FinalTodo.map((val,index) => (
            <div key={index} className="flex items-center gap-3 p-4 rounded-lg border-2 bg-white border-gray-200 hover:border-indigo-300 transition-colors">
                <span className="flex-1 text-gray-700">{val}</span>
              <button onClick={()=>DeleteTodo(index)} className="text-red-500 hover:text-red-700 transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 
                    2h8a2 2 0 002-2V6a1 1 0 
                    100-2h-3.382l-.724-1.447A1 1 
                    0 0011 2H9zM7 8a1 1 0 012 
                    0v6a1 1 0 11-2 0V8zm5-1a1 1 
                    0 00-1 1v6a1 1 0 102 
                    0V8a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                </button>
                
               

              </div>
               ))}
          </div>

          {/* Reset Button */}
          <div className="text-center mt-6">
            <button onClick={()=> setFinalTodo([])} className="border border-red-500 px-4 py-3 text-sm text-red-500  transition-colors font-semibold">
              Reset List
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}


// task -->
// 1. add functionality to add task
// 2. add functionality to delete task
// 3. add functionality to mark task as completed
// 4. add functionality to reset list
// 5. add functionality to edit task