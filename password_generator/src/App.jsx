import { useState ,useCallback,useEffect,useRef} from 'react'



function App() {
  

  const [length,setLength]  =useState(8)
  const [numberAllowed ,setNumberAllowed]=useState(false)
    const [charAllowed ,setCharAllowed]=useState(false)
    const[password ,setPassword] =useState('')

    //useRef hooks
    const passwordRef= useRef(null)
    //copy password 
    const copyPasswordToClipboard =useCallback(()=>{
      passwordRef.current?.select()
     window.navigator.clipboard.writeText(password)
    } ,[password])

    const passwordGenerator =useCallback(()=>{
      let pass = ''
      let str = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
      if(numberAllowed) str += '0123456789'
        if(charAllowed) str += '!@#$%^&*()_+-=[]{}|;:,.<>/?`~'

        for(let i=1; i<=length;i++){
          let char =Math.floor(Math.random()*str.length +1)
          pass +=str.charAt(char)
      
        }

         setPassword(pass)

    } ,[length,numberAllowed,charAllowed,setPassword])
   
    useEffect(()=>{
     passwordGenerator()
    },[length,numberAllowed,charAllowed,passwordGenerator])
  return (
  <>
  <div className='myDiv'>
  <div className='innerDiv'>
   <h1 className='text-3xl font-bold'>password generator</h1>
    <input className='myInput' type='text' value={password} placeholder='password' readOnly
    ref={passwordRef}
    />
    <button className='myBtn' onClick={copyPasswordToClipboard}>Copy</button>
    <div className='lastDiv'>
      <div className='lastCotent'> 
        <input type='range'
         min={6}
         max={100}
        value={length}
        onChange={(e)=>{
          setLength(e.target.value)
        }}
        className='cursor-pointer'

         
        />
      <label className="text-orange-500">Length{length}</label>
      </div>
      <div className='lastCotent'>
           <input type='checkbox'
           defaultChecked ={numberAllowed}
           onChange={()=>{
            setNumberAllowed((prev)=> !prev)
            }
           }
           />
      <label className="text-orange-500" >Number</label>
      </div>
    <div className='lastCotent'>
       <input type='checkbox'
         defaultChecked ={charAllowed}
           onChange={()=>{
            setCharAllowed((prev)=> !prev)
            }
           }
       />
      <label className="text-orange-500">Character</label>
    </div>
      
      </div>
  </div>
  </div>
  </>
  )
}

export default App
