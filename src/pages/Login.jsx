
import React from 'react'
import "../styles/login.css"

const Login = () => {
  return (
    <div className="login-container">

      <form className="login-form">

        <h2>Welcome Back!</h2>
        <p className="login-subtitle">Login to your account</p>

        {/* Email */}
        <div className="login-group">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />
        </div>

        {/* Password */}
        <div className="login-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            required
          />
        </div>

        {/* Remember Me */}
        <div className="login-options">
          <label>
            <input type="checkbox" />
            Remember Me
          </label>

          <a href="#">Forgot Password?</a>
        </div>

        {/* Buttons */}
        <button type="submit" className="login-btn">
          Login
        </button>

        <p className="register-link">
          Don't have an account?
          <a href="/register"> Register Now</a>
        </p>

      </form>

    </div>
  )
}

export default Login
