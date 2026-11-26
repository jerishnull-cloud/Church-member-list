
import { useState } from 'react'
import { Search, Users, ArrowLeft } from 'lucide-react'
import './Members.css'

const sampleMembers = [
  { id: 'CC-0001', name: 'John Samuel', role: 'Church Member', city: 'Chennai' },
  { id: 'CC-0002', name: 'David Raj', role: 'Church Member', city: 'Tambaram' },
  { id: 'CC-0003', name: 'Mary Joseph', role: 'Church Member', city: 'Chennai' },
  { id: 'CC-0004', name: 'Daniel Kumar', role: 'Church Member', city: 'Pallavaram' },
]

export default function Members() {
  const [search, setSearch] = useState('')

  const filteredMembers = sampleMembers.filter(member =>
    `${member.name} ${member.id} ${member.city}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <div className="members-page">
      <header className="members-header">
        <h2>CHURCH CONNECT</h2>
        <a href="/"> <ArrowLeft size={17} /> Home</a>
      </header>

      <main className="members-container">
        <div className="members-title">
          <Users size={35} />
          <h1>Church Members</h1>
          <p>Discover and connect with our church family.</p>
        </div>

        <div className="members-search">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search members by name, ID or city..."
            value={search}
            onChange={event => setSearch(event.target.value)}
          />
        </div>

        <div className="members-grid">
          {filteredMembers.map(member => (
            <div className="member-card" key={member.id}>
              <div className="member-avatar">
                {member.name.charAt(0)}
              </div>
              <h3>{member.name}</h3>
              <p>{member.id}</p>
              <span>{member.role}</span>
              <small>{member.city}</small>
            </div>
          ))}
        </div>

        {filteredMembers.length === 0 && (
          <p className="no-members">No members found.</p>
        )}
      </main>
    </div>
  )
}
