import { useState } from 'react'
import { InputBox } from './components'
import useCurrencyInfo from './hooks/usecurrencyinfo.js'

function App() {
  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState("uds")
  const [To, setTo] = useState("inr")

  return (
    <>
      <div className="bg-blue-200 h-screen">
        <div className="container text-3xl w-full flex place-content-center">
          <h1 className=''>Currency Convertor</h1>
        </div>
        {/* Input box */}
        <div className="flex justify-center"><br />
          {<InputBox />}
        </div>
      </div>
    </>
  )
}

export default App
