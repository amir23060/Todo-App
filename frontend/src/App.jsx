import './App.css'
import  { BrowserRouter, Route, Routes } from "react-router-dom"
import { Register } from './pages/log/sign up/register'
import { Login } from './pages/log/login/login'
import { Home } from './pages/home/home'
import { Backlog } from './tasks/get-task/view/backlog'
import { Ongoing } from './tasks/get-task/view/ongoing'
import { Completed } from './tasks/get-task/view/completed'
function App() {
return(
 <BrowserRouter>
 <Routes>
  <Route path='/' element={<Login/>}/>
  <Route path='/register' element={<Register/>}/>
  <Route path='/home/:id' element={<Home/>}/>
  <Route path='/ViewAll/backlog/:id' element={<Backlog/>}/>
  <Route path='/ViewAll/ongoing/:id' element={<Ongoing/>}/>
  <Route path='/ViewAll/completed/:id' element={<Completed/>}/>
 </Routes>
 </BrowserRouter>
)

  
}

export default App
