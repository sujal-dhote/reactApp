import { useState, useCallback, useEffect, useRef } from 'react'



function App() {
  const [length, setlength] = useState(8)
  const [number, setNumber] = useState(false)
  const [char, setChar] = useState(false)
  const [password, setPassword] = useState("")

  // useRef hookS
  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (number) str += "0123456789"
    if (char) str += "~!@#$%^&*()[]{}_-+="

    for (let i = 1; i <= length; i++) {
      let char= Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
       
    }

    setPassword(pass)

  }, [length, number, char, setPassword ])

  const copyPasswordToClicpboard = useCallback(() => {
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0,100)
    window.navigator.clipboard.writeText(password)
  }, [password])

  useEffect(() => {
    passwordGenerator()
  }, [length, number, char, passwordGenerator ])

  return (
   <>
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 text-orange-500 bg-gray-700'> 

    
  <h1 className='text-white text-center my-3'>
    password generator
  </h1>
  <div className='flex shadow rounded-lg overflow-hidden mb-4'>
    <input 
    type="text" 
    value={password}
    className='outline-none w-full py-1 px-3 rounded-lg bg-white  '
    placeholder="password"
    readOnly
    ref={passwordRef}
    />
<button onClick={copyPasswordToClicpboard}
 className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300">
  Copy
</button>

  </div>
  
<div className='flex text-sm gap-x-2'>
  <div className='flex items-center gap-x-1'>

    <input 
      type="range" 
      min={6} 
      max={100} 
      value={length} 
      className="w-full cursor-pointer " 
      onChange={(e) => {setlength(e.target.value)}}
    />
    <label>length:{length}</label>
  </div>
<div className='flex items-center gap-x-1'>
  <input type="checkbox"
  defaultChecked={number}
  id='numberInput'
  onChange={() => {
    setNumber((prev) => !prev)
  }} 
  />
  <label htmlFor="numberInput">Number</label>
</div>
<div className='flex items-center gap-x-1'>
  <input type="checkbox"
  defaultChecked={char}
  id='charInput'
  onChange={() => {
    setChar((prev) => !prev )
  }} 
  />
   <label htmlFor="charInput">Characters</label>
</div>
</div>
 </div>
 </>
  )
}

export default App
