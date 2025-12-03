import { useState } from 'react'
import './App.css'

function App() { 

 let[counter, setCounter]  = useState(0)


 const addValue = () => {
if (counter < 20) {
  setCounter(counter + 1)
} else {
  console.log('Maximum value reached');
  
}
  
 }

 const removeValue = () => {
  if (counter > 0) {
    setCounter(counter - 1)
  } else {
    console.log("Minimum value reaced");
    
  }
 }

  return (
    <>
    <h1>SujalDhote Aur React</h1>
    <h2>Counter value: {counter}</h2>

    <button 
    onClick={addValue}
    >Add value </button>
    <br />
    <button
    onClick={removeValue}
    >Remove value </button>
    <p>footer: </p>
    </>
  )
}

export default App
