import React, { useState } from 'react'
import List from './component/List'
import Input from './component/Input'
import './index.css'


const App = () => {
  const [todos, setTodos]=useState([])
  return (
    <div className='container'>
      <h1>My Todo</h1>
      <Input setTodos={setTodos}todos={todos}></Input>
      <List todos ={todos}></List>
    </div>
  )
}

export default App
