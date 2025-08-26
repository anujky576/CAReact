import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  let [counter, setCounter] = useState(0)
  // The useState hook is used to create a state variable called counter and a function setCounter to update it.
  // The initial value of counter is set to 0.
  // This allows the component to re-render whenever the counter value changes.

  // let counter = 5

   const addvalue = () => {
    setCounter(counter + 1)
    console.log(counter)
    // The addvalue function increments the counter by 1 and updates the state using setCounter.
    
  }

  const removevalue = () => {
  if (counter > 0) {
    setCounter(counter - 1)
  }
  // Optionally, you can log or show a message if counter is already 0
}
    // The removevalue function decrements the counter by 1 and updates the state using setCounter.
    // This will also trigger a re-render of the component, updating the displayed counter value.
  

  // const addvalue = () => {
  //   console.log(counter)
  //   counter = counter + 1
  // }
  // The addvalue function increments the counter by 1 and logs the new value to the console.
  // However, this does not trigger a re-render in React, so the displayed value will not change.
  // To make this work properly in React, we should use the useState hook to manage the state of the counter.

  return (
    <>
      <h1>Chai aur React</h1>
      <h2>Counter value: {counter}</h2>

      <button
      onClick={addvalue}
      >Add Value</button>
      <br />
      <button
      onClick={removevalue}
      >Remove Value</button>
    </>
  )
}

export default App
