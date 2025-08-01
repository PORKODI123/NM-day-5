import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div>
      <nav>
        <Link to="/" index element>Home</Link>
        <Link to="Login">LOGIN</Link> 
      </nav>
<Outlet/>
    </div>
  )
}
