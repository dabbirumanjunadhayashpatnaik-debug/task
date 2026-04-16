'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, ShieldAlert, Trash2, Users, CheckCircle, ListTodo } from 'lucide-react';

export default function AdminPanel() {
  const [users, setUsers] = useState<any[]>([]);
  const [tasks, setTasks] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState('Tasks');
  const [error, setError] = useState('');
  
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { window.location.href = '/login'; return; }
    fetchTasks(token);
    fetchUsers(token);
  }, []);

  const fetchTasks = async (token: string) => {
    try {
      const res = await fetch('/api/admin/tasks', { headers: { 'Authorization': `Bearer ${token}` }});
      const data = await res.json();
      if (res.ok) setTasks(data); else setError('Unauthorized Access. Please login as Admin.');
    } catch(e) { setError('Failed to load tasks'); }
  }

  const fetchUsers = async (token: string) => {
    try {
      const res = await fetch('/api/admin/users', { headers: { 'Authorization': `Bearer ${token}` }});
      const data = await res.json();
      if (res.ok) setUsers(data); else setError('Unauthorized Access.');
    } catch(e) { setError('Failed to load users'); }
  }

  const deleteTask = async (id: string) => {
    const token = localStorage.getItem('token');
    await fetch(`/api/tasks/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` }});
    setTasks(tasks.filter(t => t._id !== id));
  }

  const deleteUser = async (id: string) => {
    const token = localStorage.getItem('token');
    await fetch(`/api/admin/users?id=${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` }});
    setUsers(users.filter(u => u._id !== id));
  }

  if (error) return <main className="app-container" style={{ padding: '40px', color: '#ff7675' }}><h1>{error}</h1><Link href="/login" style={{ color: '#fff' }}>Login</Link></main>;

  return (
    <main className="app-container hide-scrollbar" style={{ padding: '32px 24px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <ShieldAlert color="#e84118" size={32} />
          <h2 className="heading-2">System Admin</h2>
        </div>
        <Link href="/dashboard" style={{ background: 'var(--bg-card)', color: '#fff', textDecoration: 'none', padding: '8px 16px', borderRadius: '20px', fontSize: '13px' }}>Exit to App</Link>
      </header>
      
      {/* Admin Statistics Row */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '32px', overflowX: 'auto', paddingBottom: '10px' }}>
          <div style={{ minWidth: '140px', background: 'var(--brand-gradient)', padding: '20px', borderRadius: '20px', color: '#111' }}>
             <Users size={24} style={{ marginBottom: '8px' }}/>
             <h3 style={{ fontSize: '30px', fontWeight: 700 }}>{users.length}</h3>
             <p style={{ fontSize: '13px', fontWeight: 600 }}>Total Users</p>
          </div>
          <div style={{ minWidth: '140px', background: 'var(--bg-card)', border: '1px solid rgba(255,255,255,0.05)', padding: '20px', borderRadius: '20px' }}>
             <ListTodo size={24} color="var(--brand-peach)" style={{ marginBottom: '8px' }}/>
             <h3 style={{ fontSize: '30px', fontWeight: 700 }}>{tasks.length}</h3>
             <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Global Tasks</p>
          </div>
          <div style={{ minWidth: '140px', background: 'var(--bg-card)', border: '1px solid rgba(255,255,255,0.05)', padding: '20px', borderRadius: '20px' }}>
             <CheckCircle size={24} color="#55efc4" style={{ marginBottom: '8px' }}/>
             <h3 style={{ fontSize: '30px', fontWeight: 700 }}>{tasks.filter(t => t.status === 'completed').length}</h3>
             <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Completed</p>
          </div>
      </div>

      <div style={{ background: 'var(--bg-card)', borderRadius: '24px', padding: '4px', display: 'flex', marginBottom: '24px' }}>
        <button onClick={() => setActiveTab('Tasks')} style={{ flex: 1, background: activeTab === 'Tasks' ? 'var(--brand-gradient)' : 'transparent', color: activeTab === 'Tasks' ? '#111' : 'var(--text-secondary)', border: 'none', padding: '12px 20px', borderRadius: '20px', fontSize: '14px', fontWeight: 600, cursor: 'pointer' }}>All Tasks</button>
        <button onClick={() => setActiveTab('Users')} style={{ flex: 1, background: activeTab === 'Users' ? 'var(--brand-gradient)' : 'transparent', color: activeTab === 'Users' ? '#111' : 'var(--text-secondary)', border: 'none', padding: '12px 20px', borderRadius: '20px', fontSize: '14px', fontWeight: 600, cursor: 'pointer' }}>User Accounts</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
        {activeTab === 'Tasks' ? tasks.map(task => (
          <div key={task._id} style={{ background: 'var(--bg-card)', borderRadius: '20px', padding: '20px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ color: 'var(--brand-peach)', fontSize: '13px' }}>{task.userId?.name || 'Unknown User'}</span>
              <span style={{ fontSize: '12px', background: 'rgba(255,255,255,0.1)', padding: '2px 8px', borderRadius: '10px' }}>{task.status}</span>
            </div>
            <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '4px' }}>{task.title}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '16px' }}>{task.subject}</p>
            <button onClick={() => deleteTask(task._id)} style={{ background: 'rgba(232, 65, 24, 0.2)', color: '#e84118', border: 'none', padding: '8px 16px', borderRadius: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', width: '100%', justifyContent: 'center' }}><Trash2 size={16} /> Force Delete Task</button>
          </div>
        )) : users.map(user => (
          <div key={user._id} style={{ background: 'var(--bg-card)', borderRadius: '20px', padding: '20px', border: '1px solid rgba(255,255,255,0.05)', position: 'relative' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '4px' }}>{user.name}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '4px' }}>{user.email}</p>
            <p style={{ color: '#fff', fontSize: '12px', marginBottom: '16px', fontWeight: 600 }}>Role: {user.role}</p>
            {user.role !== 'admin' && (
              <button onClick={() => deleteUser(user._id)} style={{ background: 'rgba(232, 65, 24, 0.2)', color: '#e84118', border: 'none', padding: '8px 16px', borderRadius: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', width: '100%', justifyContent: 'center' }}><Trash2 size={16} /> Delete Account</button>
            )}
          </div>
        ))}
      </div>

    </main>
  );
}
