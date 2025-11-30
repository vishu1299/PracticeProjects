"use client"
import React, { useState } from "react"
import Card from "./Components/card"
import Form from "./Components/form"



function App() {
  // yaha pai jo data aaiga users mai vo array ki form mai he hona chahiye
  const [user, setuser] = useState([])

  const handleformsubmit = (data) => {
    setuser([...user, data])
  }

  // is id mai index jo card mai use hua hai uski value aaigi
  const removecard = (id) => {
    // iska matlab yai hua ki un users ko filter kar do jinka index id sai match nahi ho raha 
    setuser(() => user.filter((item, index) => index != id))
  }
  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <Card users={user} removecard={removecard} />
      <Form handleformsubmit={handleformsubmit} />
    </div>
  )
}

export default App
