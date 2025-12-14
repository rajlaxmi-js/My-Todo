import React, { useState } from 'react'

const Input = ({setTodos,todos}) => {
  const[text,setText] = useState('')
  
return (
    <div className='input-box'>
      
      <input
       value={text}
        type='text' 
        placeholder="Enter your Todo.."
        onChange={(e)=>{
                  setText(e.target.value)
                  }}/>
    
      <button onClick={()=>{
        setTodos([...todos,text])
        setText('')
      }}>Add</button>
    </div>
  )
}

export default Input
