import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function app(){
  const [counter ,setCounter]=useState(0)
       
  return(
    <>
    
    <h1>clock :{counter}</h1>
    <button onClick={()=>setCounter(counter+1)}>+</button>
    <button onClick={()=>setCounter(counter-1)}>-</button>
    {fruit} 
    
    
    
    
    
    </>
  )
}
export default app