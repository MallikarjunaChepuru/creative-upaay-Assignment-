import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='flex'> 
    <Sidebar/>
<div className='ml-64 flex-1'>

  <Header/>
  </div>    
    </div>
  )
}

export default App
