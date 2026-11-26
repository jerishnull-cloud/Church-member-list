
import { Link } from 'react-router'
import {
  UserRound, Mail, Phone, MapPin,
  Calendar, Church, LogOut, ArrowLeft
} from 'lucide-react'
import './MemberProfile.css'

export default function MemberProfile() {
  // Temporary demonstration data.
  // Real member data will come from Supabase.
  const member = {
    name: 'John Samuel',
    memberId: 'CC-0001',
    email: 'john@example.com',
    phone: '+91 XXXXX XXXXX',
    address: 'Chennai, Tamil Nadu',
    joined: 'January 2025',
    status: 'Active'
  }

  return (
    <div className="profile-page">
      <header className="profile-header">
        <div className="profile-brand">
          <Church size={27} />
          CHURCH CONNECT
        </div>
        <Link to="/member-login" className="profile-logout">
          <LogOut size={17} /> Logout
        </Link>
      </header>

      <main className="profile-container">
        <Link to="/" className="profile-back">
          <ArrowLeft size={17} /> Home
        </Link>

        <div className="profile-heading">
          <span>MEMBER ACCOUNT</span>
          <h1>My Profile</h1>
          <p>Welcome back, {member.name}.</p>
        </div>

        <section className="profile-card">
          <div className="profile-avatar">
            <UserRound size={48} />
          </div>

          <h2>{member.name}</h2>
          <p className="profile-id">Member ID: {member.memberId}</p>
          <span className="profile-status">{member.status}</span>

          <div className="profile-details">
            <div className="profile-detail">
              <Mail />
              <div>
                <small>Email Address</small>
                <p>{member.email}</p>
              </div>
            </div>

            <div className="profile-detail">
              <Phone />
              <div>
                <small>Phone Number</small>
                <p>{member.phone}</p>
              </div>
            </div>

            <div className="profile-detail">
              <MapPin />
              <div>
                <small>Address</small>
                <p>{member.address}</p>
              </div>
            </div>

            <div className="profile-detail">
              <Calendar />
              <div>
                <small>Member Since</small>
                <p>{member.joined}</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
