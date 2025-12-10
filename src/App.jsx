import React, { useState } from 'react'
import Incre from './incre'
import Decre from './decre'
import Count from './count'

const App = () => {
  const[num, setCount ]=useState(5)
  return (
    <div>
     <Incre setCount={setCount}></Incre> 
          <Count num={num}></Count>

     <Decre setCount={setCount}></Decre>
    </div>
  )
}

export default App
