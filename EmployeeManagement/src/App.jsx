 import { Route,Routes } from 'react-router-dom'
import './App.css'
import Header from './Components/Header/Header'
import Dashboard from './Components/Dashboard/Dashboard'
import NotFound from './Components/NotFound/NoMatch'
import PostUser from './Components/Employee/PostUser'
import UpdateUser from './Components/Employee/UpdateUser'

function App() {

  return (
<>
<Header/>

<Routes>
  <Route path='/' element={<Dashboard/>}/>
  <Route path='/employee' element={<PostUser/>}/>
  <Route path='/employee/:id' element={<UpdateUser/>}/>
  <Route path='*' element={<NotFound/>}/>
</Routes>
</>
  )
}

export default App
