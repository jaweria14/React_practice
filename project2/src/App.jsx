import { useState } from 'react'
import Card from './Card.jsx'
import Myfruits from './Fruits.jsx'

function App() {
 

return ( 
  <>
 <Card  username='jaweria' id='2' />
 <Card  username='sidra' id='3'/>
  <Card  username='alishba' />
  <Myfruits/>
</>
)
}

export default App
