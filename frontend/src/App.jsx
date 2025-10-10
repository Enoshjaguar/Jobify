import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import UserSignup from './panels/users/UserSignup'

import Homepage from './Homepage'
import Login from './panels/users/UserLogin'
const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Homepage/>}/>
        <Route path='/signup' element= {<UserSignup/>} />
        <Route path='/login' element={<Login/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App