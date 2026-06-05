import React from 'react'

const App = () => {
  const nums = [1,2,3];
  return (
    <>
     {nums.map(num => (
                <h1> {num}</h1>
            ))}</>
  )
}

export default App