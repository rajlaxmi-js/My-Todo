
import React from "react"
const Decre = ({setCount}) => {
     
  return (
    <div>
      <button onClick={()=>setCount(n=>n-1)}>-</button>
      
    </div>
  )
}

export default Decre
