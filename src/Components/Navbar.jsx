import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import AdminNavbar from './Admin/AdminNavbar'
import UsersNavbar from './Users/UsersNavbar'

const Navbar = () => {
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/adminportal')

  return (
    <header className="navbar">
      <NavLink className="logo" to={isAdmin ? '/adminportal' : '/usersportal'}>
        <span className="logo-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" width="26" height="26">
            <path d="M2 3h3.2l2.4 12a1.8 1.8 0 0 0 1.8 1.4h9.8a1.8 1.8 0 0 0 1.8-1.4L23 7H6.5" stroke="#FF6B00" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="10" cy="20.5" r="1.5" fill="#FF6B00"/>
            <circle cx="18.5" cy="20.5" r="1.5" fill="#FF6B00"/>
            <path d="M12.5 9.5l2 2 3.5-3.5" stroke="#FF8C38" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
        <span className="logo-text">
          SUPER<span>CART</span>
        </span>
      </NavLink>
      {isAdmin ? <AdminNavbar /> : <UsersNavbar />}
    </header>
  )
}
export default Navbar
