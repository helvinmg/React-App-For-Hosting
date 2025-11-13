import './App.css'
import { useState } from 'react';
import Scoreboard from './components/Scoreboard';
function App() 
{
  //count is the state, setCount help us to modify the state
  //state - component memory
  //when state changes component re-render
  //state persist over re-renders
  let [count,setCount]=useState(0);
  //let callSetcount=()=>setCount(10)
  return (
    <>
      <Scoreboard/>
      <h1>Counter App</h1>
      <h2>{count}</h2>
      <button onClick={()=>setCount(count+1)}>Increment</button>
    </>
  )
}

export default App
