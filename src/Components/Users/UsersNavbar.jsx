import React from 'react'
import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { CART_UPDATED_EVENT, getCartItemCount } from '../../api/cart'
const UsersNavbar = () => {
  const [cartCount, setCartCount] = useState(0)
  useEffect(() => {
    const updateCartCount = () => {
      try {
        setCartCount(getCartItemCount())
      } catch (error) {
        console.error('Failed to read cart count:', error)
      }
    }
    updateCartCount()
    window.addEventListener(CART_UPDATED_EVENT, updateCartCount)
    window.addEventListener('storage', updateCartCount)
  
    return () => {
      window.removeEventListener(CART_UPDATED_EVENT, updateCartCount)
      window.removeEventListener('storage', updateCartCount)
    }
  }, [])

  return (
    <div className="links">
      <ul>
        <li>
          <NavLink to="/usersportal/" end>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to='/usersportal/about'>
            About
          </NavLink>
        </li>
        <li>
          <NavLink to="/usersportal/products">
            Products
          </NavLink>
        </li>
        <li>
          <NavLink to="/usersportal/cart">
            Cart <span className="cart-nav-count">{cartCount}</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/">
            Logout
          </NavLink>
        </li>
      </ul>
    </div>
  )
}
export default UsersNavbar