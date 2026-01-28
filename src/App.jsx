import React from 'react'
import Index from './components/Index'
import menus from './components/data'

const App = () => {
  return (
    <div>
      <Index menus={menus}/>
    </div>
  )
}

export default App
