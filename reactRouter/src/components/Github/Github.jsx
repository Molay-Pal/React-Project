import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
    const data= useLoaderData()
    // const [data,setData]=useState([])
    // useEffect(()=>{
    //     fetch('https://api.github.com/users/Molay-Pal')
    //     .then(response=>response.json())
    //     .then(data=>{
    //         console.log(data)
    //         setData(data)
    //     })
    // },[])
  return (
    <div className='bg-gray-500 p-5 text-3xl text-amber-200  '>
      {/* Github followers: {data.followers} */}
      <a href="https://github.com/Molay-Pal">Github</a>
      <img src={data.avatar_url} alt='Git picture' width={300}></img>
    </div>
  )
}

export default Github

export const githubInfoLoader=async()=>{
    const response =await fetch("https://api.github.com/users/Molay-Pal")
    return response.json()
}