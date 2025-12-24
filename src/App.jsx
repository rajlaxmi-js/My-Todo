import React, { useState } from 'react'
import List from './component/List'
import Input from './component/Input'
import './index.css'

const App = () => {
  const [todos, setTodos] = useState([])
  const[text,setText] = useState('')
  const [editId, setEditId] = useState(null)
  // console.log(editId)

  return (
    <div className='container'>
      <h1>My Todo</h1>

      <Input
        todos={todos}
        setTodos={setTodos}
        text={text}
        setText={setText}
        editId ={editId}
        setEditId={setEditId}
      
      />

      <List
        todos={todos}
        setTodos={setTodos}
        setText={setText}
        // editId={editId}
        setEditId={setEditId}
        
      />
    </div>
  ) 
}

export default App
