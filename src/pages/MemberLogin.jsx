
import { useState } from 'react'
import { Link } from 'react-router'
import { UserRound, Eye, EyeOff, ArrowLeft } from 'lucide-react'
import './Login.css'

export default function MemberLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  function handleLogin(e) {
    e.preventDefault()
    alert('Member authentication will be connected with Supabase.')
  }

  return (
    <div className="login-page">
      <Link to="/" className="login-back">
        <ArrowLeft size={18} /> Back to Home
      </Link>

      <div className="login-card">
        <div className="login-logo">
          <UserRound size={38} />
        </div>

        <h1>Member Login</h1>
        <p className="login-subtitle">
          Sign in to view your personal church profile.
        </p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your registered email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <div className="password-field">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>

          <button type="submit" className="login-submit">
            Sign In
          </button>
        </form>

        <p className="login-note">
          Your account provides access to your own profile only.
        </p>
      </div>
    </div>
  )
}
