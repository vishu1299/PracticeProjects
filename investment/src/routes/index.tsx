import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import InvestmentTable from '@/components/investmentTable'


export const Route = createFileRoute('/')({
  component: App,
})

function App() {

  const [investment,setInvestment] = useState("")
  const [Return,setReturn] = useState("")
  const [Duration, setDuration] = useState("")
  const [Result, setResult] = useState(0)
  const [Intrust, setIntrust] = useState(0)

  function IntrustCalculator() {
    if (investment !== "" && Return !== "" && Duration !== "") { 
      const Amount = Number(investment) * Math.pow(1 + Number(Return) / 100, Number(Duration));
      setIntrust(Amount - Number(investment))
      setResult(Amount)
    }
  }
  
  return (
    <div className="min-h-screen bg-gray-900 flex items-start justify-center p-4">
      <div className="w-full max-w-4xl">
        <h1 className="text-white text-4xl font-light text-center mb-12">
          Investment Calculator
        </h1>
        
        <div className="bg-teal-700 rounded-lg p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Initial Investment */}
            <div>
              <label className="block text-white text-xs font-semibold mb-2 uppercase tracking-wide">
                Initial Investment
              </label>
              <input
                type="number"
                value={investment}
                onChange={(e)=>setInvestment(e.target.value)}
                className="w-full bg-transparent border-2 border-white rounded px-4 py-3 text-white text-xl focus:outline-none focus:border-teal-300"
              />
            </div>

            {/* Annual Investment */}
            <div>
              <label className="block text-white text-xs font-semibold mb-2 uppercase tracking-wide">
                Annual Investment
              </label>
              <input
                type="number"
                className="w-full bg-transparent border-2 border-white rounded px-4 py-3 text-white text-xl focus:outline-none focus:border-teal-300"
              />
            </div>

            {/* Expected Return */}
            <div>
              <label className="block text-white text-xs font-semibold mb-2 uppercase tracking-wide">
                Expected Return
              </label>
              <input
                type="number"
                value={Return}
                onChange={(e)=>setReturn(e.target.value)}
                className="w-full bg-transparent border-2 border-white rounded px-4 py-3 text-white text-xl focus:outline-none focus:border-teal-300"
              />
            </div>

            {/* Duration */}
            <div>
              <label className="block text-white text-xs font-semibold mb-2 uppercase tracking-wide">
                Duration
              </label>
              <input
                type="number"
                value={Duration}
                onChange={(e)=>setDuration(e.target.value)}
                className="w-full bg-transparent border-2 border-white rounded px-4 py-3 text-white text-xl focus:outline-none focus:border-teal-300"
              />
            </div>
          </div>
          {Result !== 0 ?    <h2 className='text-white mt-3 font-semibold'>{`The Return of you investment over ${Duration} Years will be ${Result} where your intrest will be ${Intrust}` }</h2> : ""}
          <button onClick={IntrustCalculator} className='border border-white px-5 py-3 text-white rounded-2xl  mt-5 '>Calculate</button>
        </div>

        <InvestmentTable year={Duration}/>
      </div>
    </div>

  )
}
