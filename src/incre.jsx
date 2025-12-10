
import React from "react"

const Incre = ({setCount}) => {
     
  return (
    <div>
    <button onClick={()=>setCount(n=>n+1)}>+</button>
    </div>
  )
}

export default Incre;
