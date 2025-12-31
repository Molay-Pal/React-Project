import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  let [counter,setcounter] =   useState(0)

  // let counter=15

  const addValue=()=>{
    // console.log("add", 1,counter);
    // counter=counter+1
    
    if(counter==50){
      return
    }else{
      setcounter(counter+1)
    }
  }

  const removeValue=()=>{
    // console.log("remove",1,counter)
    if(counter>=1){
      setcounter(counter-1)
    }
  }

  return (
    <>
      <h1>counter</h1>
      <p>note : counter value lies between 0 to 50</p>
      <h2>counter value: {counter}</h2>
      <button onClick={addValue}>Add Value</button>
      <br />
      <br />
      <button onClick={removeValue}>Remove Value</button>
    </>
  )
}

export default App
