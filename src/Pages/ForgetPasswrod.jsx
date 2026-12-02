import React from 'react'
import { Link } from 'react-router-dom'

const ForgetPasswrod = () => {
  return (
    <div className="forgot-password-page">
      <div className="forgot-password-card">
        <div className="forgot-password-icon" aria-hidden="true">🔐</div>
        <h1>Forgot your password?</h1>
        <p className="forgot-password-subtitle">
          Don&apos;t worry! Your SuperCart account is secure. Please contact your store administrator to assist with password recovery.
        </p>
        <Link className="forgot-password-link" to="/">
          ← Back to Login
        </Link>
      </div>
    </div>
  )
}

export default ForgetPasswrod
