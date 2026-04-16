'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent, isQuickAdmin = false) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError('');
    
    const payloadEmail = isQuickAdmin ? 'admin@example.com' : email;
    const payloadPassword = isQuickAdmin ? 'password123' : password;

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: payloadEmail, password: payloadPassword })
      });
      const data = await res.json();
      
      if (res.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('userName', data.user.name);
        window.location.href = data.user.role === 'admin' ? '/admin' : '/dashboard';
      } else {
        setError(data.message || 'Login failed');
      }
    } catch(err) {
      setError('Network error');
    }
    setLoading(false);
  };

  return (
    <main className="app-container" style={{ padding: '32px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 className="heading-1" style={{ marginBottom: '8px' }}>Welcome Back</h1>
        <p className="text-regular">Login to manage your study tasks</p>
      </div>

      <form onSubmit={(e) => handleLogin(e, false)} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {error && <div style={{ color: '#e84118', background: 'rgba(232, 65, 24, 0.1)', padding: '12px', borderRadius: '12px', textAlign: 'center' }}>{error}</div>}
        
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
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
      
      <button onClick={(e) => handleLogin(e, true)} disabled={loading} style={{ 
          marginTop: '16px', 
          background: 'rgba(255,177,141,0.1)', 
          color: 'var(--brand-peach)', 
          border: '1px solid var(--brand-peach)', 
          padding: '12px', 
          borderRadius: '16px', 
          cursor: 'pointer', 
          fontWeight: 600,
          width: '100%'
      }}>
          Quick Test as Admin
      </button>

      <div style={{ textAlign: 'center', marginTop: '32px' }}>
        <span className="text-regular">Don't have an account? </span>
        <Link href="/register" style={{ color: 'var(--brand-peach)', textDecoration: 'none', fontWeight: 600 }}>Register</Link>
      </div>
      
    </main>
  );
}
