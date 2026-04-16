'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();
      
      if (res.ok) {
        // Automatically login after register
        const loginRes = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const loginData = await loginRes.json();
        if(loginRes.ok) {
           localStorage.setItem('token', loginData.token);
           localStorage.setItem('userName', loginData.user.name);
           window.location.href = '/dashboard';
        } else {
           window.location.href = '/login';
        }
      } else {
        setError(data.message || 'Registration failed');
      }
    } catch(err) {
      setError('Network error');
    }
    setLoading(false);
  };

  return (
    <main className="app-container" style={{ padding: '32px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 className="heading-1" style={{ marginBottom: '8px' }}>Create Account</h1>
        <p className="text-regular">Join the smartest study planner</p>
      </div>

      <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {error && <div style={{ color: '#e84118', background: 'rgba(232, 65, 24, 0.1)', padding: '12px', borderRadius: '12px', textAlign: 'center' }}>{error}</div>}

        <div>
          <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)', fontSize: '14px' }}>Name</label>
          <input 
            type="text" 
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="yash"
            required
            style={{ 
              width: '100%', 
              background: 'var(--bg-card)', 
              border: '1px solid rgba(255,255,255,0.05)', 
              borderRadius: '16px', 
              padding: '16px', 
              color: '#fff',
              fontSize: '15px',
              outline: 'none'
            }} 
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)', fontSize: '14px' }}>Email</label>
          <input 
            type="email" 
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="yash@example.com"
            required
            style={{ 
              width: '100%', 
              background: 'var(--bg-card)', 
              border: '1px solid rgba(255,255,255,0.05)', 
              borderRadius: '16px', 
              padding: '16px', 
              color: '#fff',
              fontSize: '15px',
              outline: 'none'
            }} 
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)', fontSize: '14px' }}>Password</label>
          <input 
            type="password" 
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            style={{ 
              width: '100%', 
              background: 'var(--bg-card)', 
              border: '1px solid rgba(255,255,255,0.05)', 
              borderRadius: '16px', 
              padding: '16px', 
              color: '#fff',
              fontSize: '15px',
              outline: 'none'
            }} 
          />
        </div>

        <button type="submit" disabled={loading} className="btn-primary" style={{ width: '100%', marginTop: '16px', borderRadius: '16px', padding: '16px' }}>
          {loading ? 'Creating...' : 'Sign Up'}
        </button>
      </form>

      <div style={{ textAlign: 'center', marginTop: '32px' }}>
        <span className="text-regular">Already have an account? </span>
        <Link href="/login" style={{ color: 'var(--brand-peach)', textDecoration: 'none', fontWeight: 600 }}>Login</Link>
      </div>
      
    </main>
  );
}
