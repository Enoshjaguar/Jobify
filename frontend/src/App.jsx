import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import UserSignup from './panels/users/UserSignup'
const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element= {<UserSignup/>} />
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App