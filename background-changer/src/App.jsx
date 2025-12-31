import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [color,setColor]=useState("black")

  return (
    <div className='w-full h-screen duration-200'
    style={{backgroundColor: color}}
    ><h1 className='text-white'>click an color from below option to change the background color</h1>
      <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'>
        <div className='flex flex-wrap justify-center gap-3 sadow-lg bg-white px-3 py-2 rounded-3xl'>
          <button onClick={()=>setColor("red")}
          className='outline-none px-8 py-2 rounded-full text-white shadow-lg'
          style={{backgroundColor:'red'}}
          >Red</button>

          <button onClick={()=>setColor("green")}
           className='outline-none px-8 py-2 rounded-full text-white shadow-lg'
          style={{backgroundColor:'green'}}
          >green</button>

          <button onClick={()=>setColor("yellow")}
           className='outline-none px-8 py-2 rounded-full text-white shadow-lg'
          style={{backgroundColor:'yellow'}}
          >yellow</button>

          <button  onClick={()=>setColor("blue")}
          className='outline-none px-8 py-2 rounded-full text-white shadow-lg'
          style={{backgroundColor:'blue'}}
          >blue</button>

          <button  onClick={()=>setColor("gray")}
          className='outline-none px-8 py-2 rounded-full text-white shadow-lg'
          style={{backgroundColor:'gray'}}
          >gray</button>

          <button onClick={()=>setColor("purple")}
           className='outline-none px-8 py-2 rounded-full text-white shadow-lg'
          style={{backgroundColor:'purple'}}
          >purple</button>

          <button onClick={()=>setColor("olive")}
           className='outline-none px-8 py-2 rounded-full text-white shadow-lg'
          style={{backgroundColor:'olive'}}
          >olive</button>
        </div>
      </div>
    </div>
  )
}

export default App
