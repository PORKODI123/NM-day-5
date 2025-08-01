import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './Components/Login'
import Layout from './Pages/Layout'

export default function App() {
  return (
    <div>
      <nav>
        <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout/> }>
          <Route path="Login" element={<Login/>}/>
            </Route>
        </Routes>
        </BrowserRouter>
      </nav>
    </div>
  )
}
