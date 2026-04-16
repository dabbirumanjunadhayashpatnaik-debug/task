'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, AlignCenter, Plus, Check, ShieldAlert, LogOut } from 'lucide-react';

type Task = {
  _id: string;
  title: string;
  subject: string;
  deadline: string;
  priority: string;
  status: string;
};

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activeTab, setActiveTab] = useState('Active');
  const [userName, setUserName] = useState('');
  
  useEffect(() => {
    const token = localStorage.getItem('token');
    const name = localStorage.getItem('userName');
    
    if (!token) {
      window.location.href = '/login';
      return;
    }
    setUserName(name || '');
    fetchTasks(token);
  }, []);

  const fetchTasks = async (token: string) => {
    try {
      const res = await fetch('/api/tasks', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) setTasks(data);
      else if (res.status === 401) window.location.href = '/login';
    } catch(e) { console.error(e); }
  }

  const markTaskDone = async (id: string) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 
           'Content-Type': 'application/json',
           'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: 'completed' })
      });
      if (res.ok) {
        setTasks(tasks.map(t => t._id === id ? { ...t, status: 'completed' } : t));
      }
    } catch(e) { console.error(e); }
  }

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    window.location.href = '/login';
  }

  const filteredTasks = tasks.filter(t => 
    activeTab === 'Active' ? ['pending', 'in-progress'].includes(t.status) : t.status === 'completed'
  );

  return (
    <main className="app-container hide-scrollbar" style={{ padding: '32px 24px', position: 'relative' }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '350px',
        background: 'linear-gradient(160deg, rgba(255,177,141,0.25) 0%, rgba(15,15,17,0) 100%)',
        zIndex: 0, pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px', margin: '0 auto' }}>
        
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '16px', gap: '8px' }}>
             <Link href="/admin" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#e84118', fontSize: '12px', fontWeight: 600, textDecoration: 'none', background: 'rgba(232, 65, 24, 0.1)', padding: '6px 12px', borderRadius: '12px' }}>
                <ShieldAlert size={14} /> Admin Access
             </Link>
             <button onClick={handleLogout} style={{ border: 'none', display: 'flex', alignItems: 'center', gap: '6px', color: '#fff', fontSize: '12px', fontWeight: 600, background: 'rgba(255, 255, 255, 0.1)', padding: '6px 12px', borderRadius: '12px', cursor: 'pointer' }}>
                <LogOut size={14} /> Logout
             </button>
        </div>

        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#ffb18d', overflow: 'hidden' }}>
              <div style={{ width: '100%', height: '100%', background: '#f28b63' }} /> 
            </div>
            <h2 className="heading-2">Hey {userName || 'yash'}!</h2>
          </div>
          <Link href="/create-task" style={{ background: 'var(--bg-card)', color: '#fff', textDecoration: 'none', padding: '10px 16px', borderRadius: '20px', fontSize: '13px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '6px' }}>
            Add Task <Plus size={14} />
          </Link>
        </header>

        <div style={{ marginBottom: '32px' }}>
          <h1 className="heading-1" style={{ fontSize: '32px' }}>
            You have got <span style={{ color: 'var(--brand-peach)' }}>{tasks.filter(t => t.status !== 'completed').length} Tasks</span><br />
            today to complete <span style={{ fontSize: '28px' }}>✍️</span>
          </h1>
        </div>

        <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
          <div style={{ flex: 1, background: 'var(--bg-card)', borderRadius: '24px', display: 'flex', alignItems: 'center', padding: '0 20px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <Search size={20} color="var(--text-secondary)" />
            <input type="text" placeholder="Search Tasks" style={{ background: 'transparent', border: 'none', color: '#fff', padding: '16px 12px', outline: 'none', width: '100%', fontSize: '15px' }} />
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 className="heading-2" style={{ color: 'var(--text-secondary)' }}>My <span style={{ color: '#fff' }}>Tasks</span></h2>
          <div style={{ background: 'var(--bg-card)', borderRadius: '24px', padding: '4px', display: 'flex' }}>
            <button onClick={() => setActiveTab('Active')} style={{ background: activeTab === 'Active' ? 'var(--brand-gradient)' : 'transparent', color: activeTab === 'Active' ? '#111' : 'var(--text-secondary)', border: 'none', padding: '8px 20px', borderRadius: '20px', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Active</button>
            <button onClick={() => setActiveTab('Done')} style={{ background: activeTab === 'Done' ? 'var(--brand-gradient)' : 'transparent', color: activeTab === 'Done' ? '#111' : 'var(--text-secondary)', border: 'none', padding: '8px 20px', borderRadius: '20px', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Done</button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '16px' }}>
          {filteredTasks.length === 0 && <p style={{ color: 'var(--text-secondary)' }}>No tasks found in this section.</p>}
          {filteredTasks.map((task: any, index: number) => (
            <div key={task._id} style={{ background: index === 0 && activeTab === 'Active' ? 'var(--card-gradient)' : 'var(--bg-card)', borderRadius: '28px', padding: '24px', border: index === 0 && activeTab === 'Active' ? '1px solid rgba(255,177,141,0.2)' : '1px solid rgba(255,255,255,0.03)', position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <span style={{ background: index === 0 && activeTab === 'Active' ? 'var(--brand-gradient)' : '#e5f3fa', color: index === 0 && activeTab === 'Active' ? '#111' : '#2d8bac', padding: '6px 14px', borderRadius: '16px', fontSize: '12px', fontWeight: 600 }}>{task.subject}</span>
                </div>
                <span style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: 500 }}>{new Date(task.deadline).toLocaleDateString()}</span>
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '8px', lineHeight: 1.3 }}>{task.title}</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '24px' }}>
                <div></div>
                {task.status !== 'completed' ? (
                   <button onClick={() => markTaskDone(task._id)} style={{ width: '44px', height: '44px', borderRadius: '22px', background: index === 0 && activeTab === 'Active' ? '#fff' : 'rgba(255,255,255,0.1)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', color: index === 0 && activeTab === 'Active' ? '#111' : '#fff', cursor: 'pointer' }}>
                    <Check size={20} strokeWidth={3} />
                  </button>
                ) : (
                  <span style={{ color: 'var(--brand-peach)', fontWeight: 600, fontSize: '13px' }}>Done</span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}
