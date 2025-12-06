import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
  const navigate = useNavigate()
  const [user] = useState(() => {
    const userStr = localStorage.getItem('user')
    if (!userStr) return null
    try { return JSON.parse(userStr) } catch { return null }
  })

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token || !user) navigate('/login')
  }, [navigate, user])

  if (!user) return null

  return (
    <div style={{ maxWidth: 480, margin: '40px auto', textAlign: 'center' }}>
      <img src={user.picture} alt={user.name} style={{ width: 96, height: 96, borderRadius: 48 }} />
      <h2 style={{ marginTop: 16 }}>Welcome, {user.name}</h2>
      <p style={{ color: '#555' }}>{user.email}</p>
      <button onClick={() => { localStorage.clear(); navigate('/login') }} style={{ marginTop: 24 }}>Logout</button>
    </div>
  )
}

export default Dashboard
