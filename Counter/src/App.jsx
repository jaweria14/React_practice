import { useState } from 'react'

import './App.css'
  
// const hasNotifications =true;

// const buttonStyle ={
//   backgroundColor :'black',
//   padding:'3px 8px',
//   color : 'white',
//   border :'1px solid whitesmoke',
//   borderRadius:'4px'

// }
function App() {
  const isLogin = false;
  let [counter ,setCounter] =useState(0)
  
  
  let addValue= ()=>{
    if(counter<20){
  setCounter(counter + 1)
    }
    

  }

   let decValue= ()=>{
      if(counter>0){
       setCounter(counter - 1)
  }
  

  }

  return (
    <div class="myDiv">
     <h1 className="text-3xl font-bold">
  Counter
  </h1>
  <div class="innerDiv">
    <h3 className='text-2xl font-bold'>Value : {counter}</h3>
    <button onClick={addValue} class="myBtn " id="btn1">Increase</button>
     <button onClick={decValue} class="myBtn" id="btn2">Decrease</button>
       <h3 className='text-2xl font-bold my-8'>Final Value :{counter}</h3>
  </div>
  {/* <div>{isLogin ? <button style={buttonStyle}>Logout</button> : <button style={buttonStyle}>Login</button>}</div> */}
   {/* <div>
    {hasNotifications && <p>hi i only render when i am true</p>}
  </div> */}
  </div>
  )
}

export default App
