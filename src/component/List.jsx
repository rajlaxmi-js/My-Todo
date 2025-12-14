import React from 'react'

const List = ({todos}) => {
  // console.log(todos)
  return (
    
      <>
        {
          todos.length === 0 ?(
          <p>no todos yet!</p>
        ):(
                    <ul>
            {todos.map((ele, index) => (
              <li key={index}>{ele}</li>
            ))}
          </ul>
        )
      }
    </>
  )
}


export default List
