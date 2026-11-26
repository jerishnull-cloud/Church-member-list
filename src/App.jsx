import About from './pages/About.jsx'
import Members from './pages/Members.jsx'
import { Routes, Route, Link } from 'react-router'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import MemberLogin from './pages/MemberLogin.jsx'
import BelieverLogin from './pages/BelieverLogin.jsx'
import MemberProfile from './pages/MemberProfile.jsx'

function ComingSoon({ title }) {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#080808',
      color: '#d6ad60',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1>{title}</h1>
      <p style={{ color: '#aaa49a' }}>
        This page is under construction.
      </p>
      <Link to="/" style={{
        color: '#080808',
        background: '#d6ad60',
        padding: '12px 22px',
        borderRadius: '7px',
        textDecoration: 'none',
        marginTop: '20px'
      }}>
        Back to Home
      </Link>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/member-login" element={<MemberLogin />} />
      <Route path="/believer-login" element={<BelieverLogin />} />
      <Route path="/member-profile" element={<MemberProfile />} />
      <Route path="/about" element={<About />} />
      <Route path="/members" element={<Members />} />
      <Route path="/contact" element={<ComingSoon title="Contact Us" />} />
      <Route path="/dashboard" element={<ComingSoon title="Admin Dashboard" />} />
      <Route path="*" element={<ComingSoon title="Page Not Found" />} />
    </Routes>
  )
}
