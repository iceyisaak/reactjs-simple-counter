import React, { useState } from 'react'
import "../styles/main.css"

const Counter = () => {

    const [count,setCount]=useState(0)

    const incrementHandler = () => {
        setCount(count+1)
    }

    const decrementHandler=()=>{
        setCount(count-1)
    }

    const resetHandler=()=>{
        setCount(0)
    }

  return (
    <section>
        <div className="container">
            <h3 className='title mb'>ReactJS Simple Counter</h3>
            <h1 className='number'>{count}</h1>
        </div>
        <div className='btn-container'>
            <button onClick={decrementHandler} className='btn'>-</button>
            <button onClick={resetHandler} className='btn'>0</button>
            <button onClick={incrementHandler} className='btn'>+</button>
        </div>
    </section>
  )
}

export default Counter