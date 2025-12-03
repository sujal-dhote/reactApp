import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'


function MyApp() {
    return (
        <div>
            <h1> Custom App!</h1>
        </div>
    )
}

export default MyApp

// const ReactElement = {
//     type: 'a',
//     props: {
//         href: 'https://google.com',
//         target: '_blank',
//     },
//     children: ' Click me to visit google'
// }

const lineBreak = (
    <>
    <br />
    <br />
    </>
)

const anotherElement = (
    <a href="https://google.com" target ='_blank'>visit google
    <br /> 
    <br /> 
    </a>
  
)


const anotherUser = " chai aur react "


 

const ReactElement = React.createElement(
    'a',
    {href: 'https://google.com', target: '_blank',},
    ' Clicke me to vivit google',
    lineBreak,  anotherElement, anotherUser, 
)


createRoot(document.getElementById('root')).render(

ReactElement
 
)
