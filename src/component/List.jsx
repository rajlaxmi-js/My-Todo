import React from 'react'

const List = ({ todos, setTodos,setText,setEditId}) => {
  return (
    <>
      <ul>
        {todos.map((ele) => (
          <div key={ele.id}>
            <li >{ele.text}</li>

            <button onClick={() =>{
             setText(ele.text)
             setEditId(ele.id)
            
             } }>
              Edit
            </button>

            <button
              onClick={() => {
                setTodos(todos.filter(e => e.id !== ele.id))
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </ul>
    </>
  )
}

export default List
