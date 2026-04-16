'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, Check } from 'lucide-react';

export default function CreateTask() {
  const [selectedTime, setSelectedTime] = useState('06:00:00');
  const [dates, setDates] = useState<any[]>([]);
  const [selectedDateIndex, setSelectedDateIndex] = useState(0);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/login';
      return;
    }

    const upcomingDates = [];
    const today = new Date();
    
    for (let i = 0; i < 5; i++) {
       const futureDate = new Date(today);
       futureDate.setDate(today.getDate() + i);
       const dayStr = futureDate.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 2);
       const dateNum = futureDate.getDate().toString().padStart(2, '0');
       upcomingDates.push({ dateObj: futureDate, dayStr, dateNum });
    }
    setDates(upcomingDates);
  }, []);
  
  const submitTask = async () => {
    if(!title) return alert('Enter a task name');
    setLoading(true);
    
    const targetDateObj = dates[selectedDateIndex]?.dateObj || new Date();
    
    const [hours, minutes, seconds] = selectedTime.split(':').map(Number);
    targetDateObj.setHours(hours || 0, minutes || 0, seconds || 0, 0);
    
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 
           'Content-Type': 'application/json',
           'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title,
          subject: 'Custom Task',
          deadline: targetDateObj.toISOString(),
          priority: 'medium',
          status: 'pending'
        })
      });
      const data = await res.json();
      if(res.ok) {
        window.location.href = '/dashboard';
      } else {
        alert('Failed to construct task: ' + (data.error || 'Server error'));
        if (res.status === 401) window.location.href = '/login';
      }
    } catch(e) {
      alert('Network request failed.');
    }
    setLoading(false);
  }

  return (
    <main className="app-container hide-scrollbar" style={{ padding: '32px 24px', position: 'relative' }}>
      
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Link href="/dashboard" style={{ color: '#fff', textDecoration: 'none' }}>
            <ChevronLeft size={28} />
          </Link>
          <h2 className="heading-1" style={{ fontSize: '26px' }}>Create Task</h2>
        </div>
      </header>

      {/* Dynamic Date Carousel */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '48px', overflowX: 'auto', paddingBottom: '8px' }} className="hide-scrollbar">
        {dates.map((dateObj, i) => (
          <div key={i} onClick={() => setSelectedDateIndex(i)} style={{ 
            minWidth: '50px', height: '90px', borderRadius: '25px', 
            background: i === selectedDateIndex ? 'var(--brand-gradient)' : 'var(--bg-card)',
            display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '8px',
            color: i === selectedDateIndex ? '#111' : '#fff', position: 'relative', cursor: 'pointer'
          }}>
            <span style={{ fontSize: '16px', opacity: i === selectedDateIndex ? 0.8 : 0.6 }}>{dateObj.dayStr}</span>
            <span style={{ fontSize: '20px', fontWeight: 600 }}>{dateObj.dateNum}</span>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <span style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>Choose Time</span>
      </div>

      {/* Styled Native Time Picker */}
      <div style={{ 
        width: '100%', 
        maxWidth: '300px',
        margin: '0 auto 40px auto',
        display: 'flex',
        justifyContent: 'center',
        background: 'var(--bg-card)',
        padding: '24px',
        borderRadius: '24px',
        border: '1px solid rgba(255,255,255,0.05)'
      }}>
        <input 
          type="time" 
          step="1" // Enables seconds
          value={selectedTime}
          onChange={(e) => setSelectedTime(e.target.value)}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--brand-peach)',
            fontSize: '32px',
            fontWeight: 700,
            outline: 'none',
            fontFamily: 'inherit',
            textAlign: 'center'
          }}
        />
      </div>

      <h3 className="heading-2" style={{ fontSize: '18px', marginBottom: '16px' }}>Task Name</h3>
      <div style={{ 
        background: '#fff', borderRadius: '24px', padding: '6px 6px 6px 20px', 
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '400px', margin: '0 auto'
      }}>
        <input type="text" placeholder="New Task..." value={title} onChange={(e) => setTitle(e.target.value)}
          style={{ border: 'none', outline: 'none', background: 'transparent', color: '#111', fontSize: '15px', fontWeight: 500, width: '100%' }} />
        <button onClick={submitTask} disabled={loading} style={{ 
          width: '48px', height: '48px', borderRadius: '50%', background: 'var(--bg-dark)', border: 'none', 
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: loading ? 'not-allowed' : 'pointer'
        }}>
          <Check size={20} strokeWidth={3} />
        </button>
      </div>

    </main>
  );
}
