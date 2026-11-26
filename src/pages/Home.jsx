
import { Link } from 'react-router'
import { Church, Users, Heart, ArrowRight } from 'lucide-react'
import './Home.css'

export default function Home() {
  return (
    <div className="home-page">
      <nav className="home-nav">
        <div className="home-logo">
          <Church size={28} />
          <span>CHURCH CONNECT</span>
        </div>

        <div className="home-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/members">Members</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/member-login">Member Login</Link>
          <Link to="/believer-login">Believer Login</Link>
          <Link to="/login" className="home-login">Admin Login</Link>
        </div>

      </nav>

      <main className="home-hero">
        <div className="hero-content">
          <span className="hero-tag">WELCOME TO OUR CHURCH</span>
          <h1>Connected in <span>Faith.</span><br />United in Love.</h1>
          <p>
            A place to grow in faith, build relationships,
            and stay connected with our church family.
          </p>

          <div className="hero-buttons">
            <Link to="/about" className="gold-button">
              Discover Our Church <ArrowRight size={18} />
            </Link>
            <Link to="/members" className="outline-button">
              <Users size={18} /> Member Directory
            </Link>
          </div>
        </div>

        <div className="hero-icon">
          <div className="hero-circle">
            <Church size={100} strokeWidth={1} />
            <Heart size={30} />
          </div>
        </div>
      </main>

      <footer className="home-footer">
        <p>© {new Date().getFullYear()} CHURCH CONNECT. All rights reserved.</p>
        <p>Growing Together in Faith <Heart size={14} /></p>
      </footer>
    </div>
  )
}
