import React, { useState } from 'react'

const Input = ({setTodos,todos,text,setText,editId,setEditId}) => {

  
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
        if(text.trim()==""){
          return
        }
      if(editId){
        setTodos(todos.map(todos =>
          todos.id==editId ?{...todos,text}:todos
        ))
        setEditId(null)
        editId('')
      }else{
        setTodos([...todos,{id:Date.now(),text}])
        setText('')
      }
       
      
        

      }}>{
        editId? "Update":"Add"
      }</button>
    </div>
  )
}

export default Input
