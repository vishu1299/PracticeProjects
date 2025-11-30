// for any queries see telegram download folder (how to integrate api [time from 42 mintues])
import useEffect from "react";

function App() {

  useEffect(() => {
    // where we will write here will be printed when the component is created
    console.log("component is created!")

    // now useEffect also provide return function (ismai jo bhi function hoga vo tab chalega jab component delete hoga )
    // example 

    return () => {
      console.log("component is deleted")
    }

  }, [])

  return (
    <div>
      <h1>hello</h1>
    </div>
  )
}

export default App


//1.  No dependency passed:

// useEffect(() => {
//Runs on every render
// });


//2, An empty array:

// useEffect(() => {
//Runs only on the first render
// }, []);

// 3.  Props or state values:

// useEffect(() => {
//Runs on the first render
//And any time any dependency value changes
// }, [prop, state]);