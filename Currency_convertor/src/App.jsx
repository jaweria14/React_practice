import { useState } from 'react'
import { InputBox } from './components'
import {useCurrencyInfo} from './hooks/useCurrencyInfo'

function App() {
  const [amount, setAmount] = useState(0)
  const  [from,setFrom]  =useState('usd')
  const  [to,setTo]  =useState('inr')
  const  [amountConverted,setAmountConverted]  =useState('inr')
  const currencyInfo= useCurrencyInfo(from)
  const options=Object.keys(currencyInfo)
  return (
   <>
   <h1 className='text-3xl font-bold underline'>Hi i am here !</h1>
   </>
  )
}

export default App
