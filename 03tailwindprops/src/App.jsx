import React from 'react'

import Card from './component/Card'

function App() {
  // const [count, setCount] = useState(0)
  // let myObj = {
  //   username: " sujal",
  //   age: " 21"
  // }

  // let newArr = [1,2,3]

  return (
   <>
      <h1 className='bg-green-700 text-black p-4 rounded-xl mb-4'>Hello World</h1>
        
        <Card username="sujalDhote" profile='profile'/>
        <Card username="superman" profile='hero'/>

    </>
  )
}

export default App
