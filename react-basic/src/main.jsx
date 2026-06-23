import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'


import App from './App.jsx'
function Myfunc() {
    return (
        <p>hi i am here</p>
    );
}

// const myElement = (
//     <a href="https://google.com" target="_blank">
//         Visit Google
//     </a>
// );

// const anotherElement = React.createElement(
//     'a',
//     {
//         href: 'https://google.com',
//         target: '_blank'
//     },
//     'Visit Google'
// );
createRoot(document.getElementById('root')).render(
  
   <>
   <Myfun/>
<App/>  
 </>
 
)
