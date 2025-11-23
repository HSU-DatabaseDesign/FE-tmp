import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import { HomePage } from "./pages/homePage/HomePage"
import { DetailNovel } from "./pages/detailNovel/DetailNovel"
import { Login } from "./pages/login/Login"
import { Register } from "./pages/register/Register"
import { MyPage } from "./pages/mypage/MyPage"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomePage/>} />
        <Route path='/detail/:id' element={<DetailNovel/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/register' element={<Register/>} />
        <Route path='/mypage' element={<MyPage/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
