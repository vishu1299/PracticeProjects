import { useState } from "react";

export default function ProjectDetailPage({ data, Formindex,deleteFunction }) {
  const tasks = []
const [inputData,setInputData] = useState(tasks)
  const [inputValue, setInputvalue] = useState("")
  
  function addInputdata() {
    if (inputValue !== "") { 
      const copydata = [...inputData,inputValue]
      setInputData(copydata)
      setInputvalue("")
    }
  }

  function filterSubTask(Myindex) {
    const filteredData = inputData.filter((_, index) => (
      Myindex !== index
    ))
    setInputData(filteredData)
  }
  return (
    <div className="flex-1 bg-white overflow-y-auto">

      {/* Header Section */}
      <div className="bg-white p-8 border-b border-gray-200">

        {/* Title & Delete */}
        <div className="flex justify-between items-start mb-4">
          <h1 className="text-5xl font-bold text-gray-900">{data[Formindex]?.title}</h1>
          <button onClick={deleteFunction} className="text-gray-700 hover:text-gray-900 font-semibold text-lg transition-colors">
            Delete
          </button>
        </div>

        {/* Date */}
        <p className="text-gray-500 text-lg mb-6">{data[Formindex]?.date}</p>

        {/* Description */}
        <p className="text-gray-700 text-lg mb-4">{data[Formindex]?.description}</p>

        <div className="border-b border-gray-300"></div>
      </div>

      {/* Tasks Section */}
      <div className="p-8">

        <h2 className="text-4xl font-bold text-gray-900 mb-8">Tasks</h2>

        <div className="flex gap-4 mb-8">
          <input
            value={inputValue}
            onChange={(e)=> setInputvalue(e.target.value)}
            type="text"
            placeholder="Add Task"
            className="flex-1 bg-gray-300 px-4 py-3 rounded-lg text-gray-700 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-400"
          />
          <button onClick={addInputdata} className="text-gray-700 hover:text-gray-900 font-semibold text-lg transition-colors">
            Add Task
          </button>
        </div>

        <div className="space-y-4">
          {inputData.map((task, index) => (
            <div
              key={index}
              className="bg-gray-100 p-6 rounded-lg flex justify-between items-center hover:bg-gray-150 transition-colors"
            >
              <p  className="text-gray-900 text-lg font-medium">{task}</p>
              <button onClick={()=>filterSubTask(index)} className="text-gray-700 hover:text-gray-900 font-semibold transition-colors">
                Clear
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
