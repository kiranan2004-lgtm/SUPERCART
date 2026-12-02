import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'

const PageNotFound = () => {
  useEffect(() => {
    document.title = 'Page Not Found | SUPERCART'
  }, [])
  return (
    <div className="not-found-page">
      <div className="not-found-card">
        <span className="not-found-code">404</span>
        <h1>Page Not Found</h1>
        <p>The page you are looking for in SuperCart does not exist or has been moved.</p>
        <Link className="not-found-btn" to={'/'}>Go To Home Page</Link>
      </div>
    </div>
  )
}

export default PageNotFound
