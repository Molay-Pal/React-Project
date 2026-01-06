import { useState,useCallback, useEffect, useRef} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'

function App() {
  const [length, setlength] = useState(8)
  const [numberallowed,setnumber]=useState(false)
  const [characterallowed,setcharacter]=useState(false)
  const [password,setpassword]=useState("")

  const passwordGenerator=useCallback(()=>{
    let pass=""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numberallowed) str+="0123456789"
    if(characterallowed) str+="~!@#$%^&*()+-_`[]?"

    for(let i=1;i<=length;i++){
      let char=Math.floor(Math.random()*str.length+1)
      pass += str.charAt(char)
    }
    setpassword(pass)

  },[length,numberallowed,characterallowed,setpassword])

  const copyPasswordToclipboard=useCallback(()=>{
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0,100);
    window.navigator.clipboard.writeText(password)
  },[password])

  //useRef hook
  const passwordRef=useRef(null)

  //useEffect hook
  useEffect(()=>{
    passwordGenerator()
  },[length,numberallowed,characterallowed,passwordGenerator])

  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-10 py-10 my-30 text-orange-500 bg-gray-800'>
        <h1 className='text-white text-center '>Password Generator</h1>
        <div className='flex shadow rounded-lg  bg-white mb-4 mt-4'>
          <input 
          type="text"
          value={password}
          className='outline-none w-full py-2 px-3 text-black'
          placeholder='password'
          readOnly
          ref={passwordRef}
          />
          <button onClick={copyPasswordToclipboard}
          className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>copy</button>
        </div>
        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input 
            type="range" 
            min={6}
            max={100}
            value={length}
            className='cursor-pointer'
            onChange={(e)=>{setlength(e.target.value)}}
            />
            <label>Length:{length}</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input 
            type="checkbox"
            defaultChecked={numberallowed}
            id='numberInput'
            onChange={()=>{
              setnumber((prev)=>!prev)
            }}
             />
             <label htmlFor='numberInput'>Numbers</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input 
            type="checkbox"
            defaultChecked={numberallowed}
            id='characterInput'
            onChange={()=>{
              setcharacter((prev)=>!prev)
            }}
             />
             <label htmlFor='characterInput'>Character</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
