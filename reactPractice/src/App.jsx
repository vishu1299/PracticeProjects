"use Client"
import React, { useState } from 'react'
import Navbar from './Components/navbar'
import { Card } from './Components/card'
import Form from './FormHandling/form'



function App() {

  const data = [
    {
      image: "https://www.pexels.com/photo/brown-hummingbird-selective-focus-photography-1133957/",
      heading: "vishu",
      subheading: "artist",
      added: false
    },
    {
      image: "https://images.pexels.com/photos/45853/grey-crowned-crane-bird-crane-animal-45853.jpeg?auto=compress&cs=tinysrgb&w=600",
      heading: "dev",
      subheading: "artist",
      added: false
    },
    {
      image: "https://images.pexels.com/photos/1386604/pexels-photo-1386604.jpeg?auto=compress&cs=tinysrgb&w=600",
      heading: "ritik",
      subheading: "artist",
      added: false
    },
    {
      image: "https://images.pexels.com/photos/135940/pexels-photo-135940.jpeg?auto=compress&cs=tinysrgb&w=600",
      heading: "Eshu",
      subheading: "artist",
      added: false
    }
  ]
  // here we have stored data in songdata so thaty it can be updated
  const [songdata, setsongdata] = useState(data)

  const handleclick = (index) => {
    // we need to map so that we can get all the values
    setsongdata((prev) => {
      return prev.map((item, itemindex) => {
        if (itemindex === index) {
          return { ...item, added: !item.added }
        }
        return item;
        // ASK WHATS THE PROBLEM IN THIS (MATLAB TO SAME HAI NA ISKA)
        // { itemindex === index ? { ...item, added: !item.added } : item }
      })
    })

  }

  // jaha par state bani hai aap sirf vahi state ko change kar sakte ho na ki child component mai directly 
  // so what we can do is we can write function here (update state here and send this to child component using props)
  return (
    <div>
      {/* now we will send updated data stored in setsongdata to navbar comonent  */}
      <Navbar data={songdata} />
      <div className="flex">
        {songdata.map((obj, index) => (
          // here data is sent stord in obj through props so that it can be used in its child components
          <Card data={obj} handleclick={handleclick} index={index} />
        )
        )}

        < Form />
      </div>
    </div>
  )

}

export default App
