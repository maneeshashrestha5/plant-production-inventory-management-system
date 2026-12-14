
import { useState } from 'react'
import './App.css'
import Dashboard from './Dashboard'
import PlantManagement from './PlantManagement'
import DamageManagement from './DamageManagement'
import ProductionManagement from './ProductionManagement'
import InventoryManagement from './InventoryManagement'
import DispatchManagement from './DispatchManagement'
import Reports from './Reports'


function App() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [page, setPage] = useState('login')
  const [activeModule, setActiveModule] = useState('')

  function handleLogin(e) {
    e.preventDefault()

    if (username.trim() === '' || password === '') {
      alert('Please enter username and password')
      return
    }

    setPage('dashboard')
  }

  function handleSignup(e) {
    e.preventDefault()

    const form = e.target
    const newPassword = form.elements.password.value
    const confirmPassword = form.elements.confirmPassword.value

    if (newPassword !== confirmPassword) {
      alert('Passwords do not match!')
      return
    }

    alert('Passwords match! Email verification will be added next.')
  }

  function handleForgotPassword(e) {
    e.preventDefault()
    alert('Password reset and email OTP will be connected next.')
  }

 
if (page === 'dashboard' && activeModule === 'plants') {
  return (
    <PlantManagement
      onBack={() => setActiveModule('')}
    />
  )
}


if (page === 'dashboard' && activeModule === 'damage') {
  return (
    <DamageManagement
      onBack={() => setActiveModule('')}
    />
  )
}


if (page === 'dashboard' && activeModule === 'production') {
  return (
    <ProductionManagement
      onBack={() => setActiveModule('')}
    />
  )
}


if (page === 'dashboard' && activeModule === 'inventory') {
  return (
    <InventoryManagement
      onBack={() => setActiveModule('')}
    />
  )
}


if (page === 'dashboard' && activeModule === 'dispatch') {
  return (
    <DispatchManagement
      onBack={() => setActiveModule('')}
    />
  )
}

if (page === 'dashboard' && activeModule === 'reports') {
  return (
    <Reports
      onBack={() => setActiveModule('')}
    />
  )
}


if (page === 'dashboard') {
  return (
    <Dashboard
      onLogout={() => {
        setUsername('')
        setPassword('')
        setActiveModule('')
        setPage('login')
      }}
      onOpenModule={(module) => setActiveModule(module)}
    />
  )
}

  return (
    <div className="login-container">
      {page === 'signup' ? (
        <form className="login-box" onSubmit={handleSignup}>
          <h2>Create Account</h2>

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            minLength="8"
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            required
            minLength="8"
          />

          <button type="submit">Sign Up</button>

          <p>
            Already have an account?{' '}
            <button
              type="button"
              onClick={() => setPage('login')}
            >
              Back to Login
            </button>
          </p>
        </form>
      ) : page === 'forgot' ? (
        <form className="login-box" onSubmit={handleForgotPassword}>
          <h2>Forgot Password</h2>

          <input
            type="email"
            name="email"
            placeholder="Enter your registered email"
            required
          />

          <button type="submit">Reset Password</button>

          <p>
            <button
              type="button"
              onClick={() => setPage('login')}
            >
              Back to Login
            </button>
          </p>
        </form>
      ) : (
        <form className="login-box" onSubmit={handleLogin}>
          <h2>Plant Production and Inventory Management System</h2>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>

          <p>
            <button
              type="button"
              onClick={() => setPage('forgot')}
            >
              Forgot Password?
            </button>
          </p>

          <p>
            Don't have an account?{' '}
            <button
              type="button"
              onClick={() => setPage('signup')}
            >
              Sign Up
            </button>
          </p>
        </form>
      )}
    </div>
  )
}

export default App

