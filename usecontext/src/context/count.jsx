import { useState } from 'react'
import { Mycontext } from './mycontext'

function ContextCount({children}) {

    const [count, setCount] = useState(0)
    
  return (
    <Mycontext.Provider value={{count,setCount}}>
      {children}
    </Mycontext.Provider>
  )
}

export default ContextCount
