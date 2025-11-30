import Sidebar from './Sidebar'
import EmptyState from './EmptyState'
import { useState } from 'react'
import ProjectDetailPage from './formdetail';


export default function MainLayout() {
  interface Project {
  title: string;
  description: string;
  date: string;
}

  const [savedData, setFormdata] = useState<Project[]>([]);
  const [tasksIndex, setTasksIndex] = useState();
  const [isOpen, setIsOpen] = useState("default")
  const [Formvalues, setFormvalues] = useState({
    title: "",
    description: "",
    date: "",
  })

  function handleValues(values: any, changedVal: any) {
    
     setFormvalues((prevUserInput) => {
      return {
        ...prevUserInput,
        [values]: changedVal,
      };
     });
  }

  function resetForm() {
    if (Formvalues.title !== "" || Formvalues.description !== "" || Formvalues.date !== "") {
       setFormdata(prev => [...prev, Formvalues])
 setFormvalues({
    title: "",
    description: "",
    date: "",
  })
    }
  }

  function DeleteProject() {
    const newprojectData = savedData.filter((_,index) => (
      tasksIndex !== index
    ))
    setFormdata(newprojectData)
    setIsOpen("default")

    // option 1 ki mai do filter cahluu 1 to remove sidebar data and 1 for form detail data
    //option 2 ki mai sidebar ka data delete kar du or // setIsOpen("default") kar do taki vo hat jai 
    // option 3 aap batao kya kar sakte because i need to delete entire page 
  }


  return (
    <div className="flex h-screen bg-white">
      {/* Sidebar */}
      <Sidebar setOpenForm={setIsOpen} formData={savedData} setindex ={setTasksIndex}/>

      {isOpen === "default" && <EmptyState />}

      {isOpen === "projectForm" && <div className="flex-1 flex flex-col  bg-gray-50 mx-auto p-6">
      
      {/* TITLE */}
      <label className="block text-sm font-semibold mb-1">TITLE</label>
      <input
        type="text"
        placeholder="Enter title"
          className="w-full border border-gray-300 bg-gray-100 p-2 mb-4"
          value={Formvalues.title}
          onChange={(e)=>handleValues("title",e.target.value)}
      />

      {/* DESCRIPTION */}
      <label className="block text-sm font-semibold mb-1">DESCRIPTION</label>
      <textarea
        placeholder="Enter description"
          className="w-full border border-gray-300 bg-gray-100 p-2 mb-4"
          value={Formvalues.description}
          onChange={(e)=>handleValues("description",e.target.value)}
      ></textarea>

      {/* DATE */}
      <label className="block text-sm font-semibold mb-1">DUE DATE</label>
      <input
        type="date"
          className="w-full border border-gray-300 bg-gray-100 p-2 mb-6"
           value={Formvalues.date}
          onChange={(e)=>handleValues("date", e.target.value)}
      />

      {/* BUTTONS */}
      <div className="flex justify-end gap-4">
        <button onClick={()=> setIsOpen("default")} className="text-gray-600">Cancel</button>
        <button onClick={resetForm} className="bg-black text-white px-4 py-2 rounded">
          Save
        </button>
      </div>
      </div>}
      {isOpen === "projectDetail" && <ProjectDetailPage data={savedData} Formindex={tasksIndex} deleteFunction={DeleteProject} />}
    </div>
  )
}

