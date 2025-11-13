import { useState } from 'react';
function Scoreboard() 
{
  let [score,setScore]=useState(10);
  return (
    <>
      <h1>Score Board</h1>
      <h2>{score}</h2>
      <button onClick={()=>setScore(score+10)}>Goal</button>
      <button onClick={()=>setScore(score-5)}>Red Card</button>
      <button onClick={()=>setScore(0)}>Reset</button>
    </>
  )
}
export default Scoreboard
