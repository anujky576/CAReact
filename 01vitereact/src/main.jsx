import { StrictMode } from 'react'
import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

function MyApp() {
  return (
    <div>
      <h1>Anuj with App</h1>
    </div>
  )
}

// const ReactElement = { 
//     type: 'a',
//     props: {
//         href: 'https://google.com',
//         target: '_blank'
//     },
//     Children: 'Click me to visit Google'
// };
//Ye javascript object is not a valid React element, it is just a plain object.

const anotherElement = (
    <a href="https://google.com" target="_blank">
        Visit Google
    </a>
)

const anotherUser = 'Ayush';
//Ye anotherElement is a valid React element, it is a JSX syntax that will be transpiled to React.createElement method.

const reactElement = React.createElement(
    'a',
    { href: 'https://google.com', target: '_blank' },
    'Click me to visit Google',
    anotherUser
    //isme curly braces ki zrurt nhi padi for variable.
)
//ye reactElement is a valid React element, it is a React element created using React.createElement method.

createRoot(document.getElementById('root')).
render(
  
  reactElement
)
