import React from 'react'
import Login from './components/Login'
import Navbar from './components/Navbar'
import Addblog from './components/Addblog'
import { Routes,Route } from 'react-router-dom'
import Blog from './components/Blog'
import PrivateRoutes from './components/PrivateRoutes'

const App = () => {
  return (
    <div>
     
<Navbar/>
<Routes>
  <Route path='/login' element={<Login/>}></Route>
  <Route element={<PrivateRoutes/>}>
  <Route path='/addblog' element={<Addblog/>}></Route>
</Route>
   <Route path='/blog' element={<Blog/>}></Route>
  </Routes>

    </div>
  )
}



export default App
