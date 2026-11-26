
import { Church, Heart, Users, BookOpen } from 'lucide-react'
import './About.css'

export default function About() {
  return (
    <div className="about-page">
      <header className="about-header">
        <h2>CHURCH CONNECT</h2>
        <a href="/">← Back to Home</a>
      </header>

      <main className="about-container">
        <section className="about-hero">
          <Church size={48} />
          <h1>About Our Church</h1>
          <p>Connected in Faith. United in Love.</p>
        </section>

        <section className="about-content">
          <h2>Welcome to Our Church Family</h2>
          <p>
            We are a community of believers growing together in faith,
            sharing God's love, and supporting one another through
            every season of life.
          </p>

          <div className="about-cards">
            <div className="about-card">
              <Heart size={32} />
              <h3>Our Mission</h3>
              <p>To share God's love and serve our community with compassion.</p>
            </div>

            <div className="about-card">
              <Users size={32} />
              <h3>Our Community</h3>
              <p>To build a welcoming family where everyone belongs.</p>
            </div>

            <div className="about-card">
              <BookOpen size={32} />
              <h3>Our Faith</h3>
              <p>To grow through prayer, worship, and God's Word.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
