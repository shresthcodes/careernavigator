import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, MapPin, Briefcase, GraduationCap, Save, CheckCircle } from 'lucide-react';
import { profileAPI } from '../services/api';
import { useAuthStore } from '../store/authStore';

export default function Profile() {
  const user = useAuthStore((state) => state.user);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    bio: '',
    skills: '',
    experience: '',
    education: ''
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await profileAPI.getProfile();
        const p = res.data;
        setFormData({
          name: p.name || user?.name || '',
          email: p.email || user?.email || '',
          phone: p.phone || '',
          location: p.location || '',
          bio: p.bio || '',
          skills: Array.isArray(p.skills) ? p.skills.join(', ') : (p.skills || ''),
          experience: p.experience || '',
          education: p.education || ''
        });
      } catch {
        setFormData(f => ({ ...f, name: user?.name || '', email: user?.email || '' }));
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setSaving(true);
    try {
      await profileAPI.updateProfile(formData);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {
      alert('Failed to save profile. Make sure backend is running.');
    } finally {
      setSaving(false);
    }
  };

  const calculateCompletion = () => {
    const fields = Object.values(formData);
    const filled = fields.filter(f => f && String(f).trim() !== '').length;
    return Math.round((filled / fields.length) * 100);
  };

  if (loading) return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0f0a2e, #1a1040)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ color: '#a78bfa', fontSize: 18, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Loading profile...</div>
    </div>
  );

  const completion = calculateCompletion();

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '12px 16px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(124,58,237,0.25)',
    borderRadius: 12, color: 'white', fontSize: 14,
    outline: 'none', boxSizing: 'border-box',
    fontFamily: "'Inter', sans-serif",
    transition: 'border-color 0.15s',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block', color: 'rgba(167,139,250,0.8)',
    fontSize: 13, fontWeight: 600, marginBottom: 8,
    fontFamily: "'Plus Jakarta Sans', sans-serif",
  };

  const sectionStyle: React.CSSProperties = {
    background: 'linear-gradient(135deg, rgba(124,58,237,0.08), rgba(15,10,40,0.7))',
    border: '1px solid rgba(124,58,237,0.2)',
    borderRadius: 20, padding: 24,
    boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0f0a2e 0%, #1a1040 50%, #0d0820 100%)', padding: '32px 16px' }}>
      {/* bg blobs */}
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 0 }}>
        <div style={{ position: 'absolute', top: '-10%', left: '-5%', width: 400, height: 400, background: 'radial-gradient(circle, rgba(124,58,237,0.15), transparent 70%)', borderRadius: '50%', filter: 'blur(60px)' }} />
        <div style={{ position: 'absolute', bottom: '-10%', right: '-5%', width: 350, height: 350, background: 'radial-gradient(circle, rgba(91,33,182,0.12), transparent 70%)', borderRadius: '50%', filter: 'blur(60px)' }} />
      </div>

      <div style={{ maxWidth: 720, margin: '0 auto', position: 'relative', zIndex: 1 }}>

        {/* Header card */}
        <div style={{ background: 'linear-gradient(135deg, #4c1d95, #7c3aed, #5b21b6)', borderRadius: 24, padding: '32px 32px 28px', marginBottom: 24, position: 'relative', overflow: 'hidden', boxShadow: '0 12px 40px rgba(124,58,237,0.4)' }}>
          <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, background: 'radial-gradient(circle, rgba(255,255,255,0.1), transparent 70%)', borderRadius: '50%' }} />
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)', backgroundSize: '24px 24px', opacity: 0.5 }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
              <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', border: '2px solid rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <User style={{ width: 24, height: 24, color: 'white' }} />
              </div>
              <div>
                <h1 style={{ color: 'white', fontSize: 28, fontWeight: 900, margin: 0, fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: '-0.5px' }}>Your Profile</h1>
                <p style={{ color: 'rgba(196,181,253,0.8)', fontSize: 13, margin: 0 }}>Complete your profile to get better job matches</p>
              </div>
            </div>
            <div style={{ marginTop: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 13, fontWeight: 600 }}>Profile Completion</span>
                <span style={{ color: 'white', fontSize: 13, fontWeight: 800 }}>{completion}%</span>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.2)', borderRadius: 999, height: 8, overflow: 'hidden' }}>
                <div style={{ height: '100%', background: 'white', borderRadius: 999, width: `${completion}%`, transition: 'width 0.5s ease', boxShadow: '0 0 12px rgba(255,255,255,0.5)' }} />
              </div>
            </div>
          </div>
        </div>

        {saved && (
          <div style={{ background: 'rgba(74,222,128,0.1)', border: '1px solid rgba(74,222,128,0.4)', borderRadius: 14, padding: '14px 18px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
            <CheckCircle style={{ width: 20, height: 20, color: '#4ade80' }} />
            <span style={{ color: '#4ade80', fontWeight: 600, fontSize: 14 }}>Profile saved successfully!</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

          {/* Basic Info */}
          <div style={sectionStyle}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #7c3aed, #5b21b6)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(124,58,237,0.4)' }}>
                <User style={{ width: 18, height: 18, color: 'white' }} />
              </div>
              <h2 style={{ color: 'white', fontSize: 18, fontWeight: 800, margin: 0, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Basic Information</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
              <div>
                <label style={labelStyle}>Full Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange}
                  style={inputStyle} placeholder="John Doe"
                  onFocus={e => (e.target.style.borderColor = 'rgba(124,58,237,0.6)')}
                  onBlur={e => (e.target.style.borderColor = 'rgba(124,58,237,0.25)')} />
              </div>
              <div>
                <label style={labelStyle}>Email</label>
                <input type="email" name="email" value={formData.email}
                  style={{ ...inputStyle, background: 'rgba(255,255,255,0.03)', color: 'rgba(148,163,184,0.6)', cursor: 'not-allowed' }} disabled />
              </div>
              <div>
                <label style={labelStyle}>Phone</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange}
                  style={inputStyle} placeholder="+91 98765 43210"
                  onFocus={e => (e.target.style.borderColor = 'rgba(124,58,237,0.6)')}
                  onBlur={e => (e.target.style.borderColor = 'rgba(124,58,237,0.25)')} />
              </div>
              <div>
                <label style={labelStyle}>Location</label>
                <input type="text" name="location" value={formData.location} onChange={handleChange}
                  style={inputStyle} placeholder="Mumbai, India"
                  onFocus={e => (e.target.style.borderColor = 'rgba(124,58,237,0.6)')}
                  onBlur={e => (e.target.style.borderColor = 'rgba(124,58,237,0.25)')} />
              </div>
            </div>
          </div>

          {/* Bio */}
          <div style={sectionStyle}>
            <label style={{ ...labelStyle, fontSize: 15, marginBottom: 12 }}>Bio</label>
            <textarea name="bio" value={formData.bio} onChange={handleChange} rows={4}
              style={{ ...inputStyle, resize: 'vertical', minHeight: 100 }}
              placeholder="Tell us about yourself..."
              onFocus={e => (e.target.style.borderColor = 'rgba(124,58,237,0.6)')}
              onBlur={e => (e.target.style.borderColor = 'rgba(124,58,237,0.25)')} />
          </div>

          {/* Skills */}
          <div style={sectionStyle}>
            <label style={{ ...labelStyle, fontSize: 15, marginBottom: 12 }}>Skills <span style={{ color: 'rgba(148,163,184,0.5)', fontWeight: 400 }}>(comma separated)</span></label>
            <input type="text" name="skills" value={formData.skills} onChange={handleChange}
              style={inputStyle} placeholder="React, Node.js, Python, SQL"
              onFocus={e => (e.target.style.borderColor = 'rgba(124,58,237,0.6)')}
              onBlur={e => (e.target.style.borderColor = 'rgba(124,58,237,0.25)')} />
          </div>

          {/* Experience */}
          <div style={sectionStyle}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div style={{ width: 32, height: 32, borderRadius: 9, background: 'rgba(96,165,250,0.2)', border: '1px solid rgba(96,165,250,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Briefcase style={{ width: 16, height: 16, color: '#60a5fa' }} />
              </div>
              <label style={{ ...labelStyle, margin: 0, color: '#60a5fa' }}>Experience</label>
            </div>
            <textarea name="experience" value={formData.experience} onChange={handleChange} rows={3}
              style={{ ...inputStyle, resize: 'vertical' }}
              placeholder="Software Engineer at XYZ Company (2020-2023)"
              onFocus={e => (e.target.style.borderColor = 'rgba(96,165,250,0.5)')}
              onBlur={e => (e.target.style.borderColor = 'rgba(124,58,237,0.25)')} />
          </div>

          {/* Education */}
          <div style={sectionStyle}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div style={{ width: 32, height: 32, borderRadius: 9, background: 'rgba(52,211,153,0.15)', border: '1px solid rgba(52,211,153,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <GraduationCap style={{ width: 16, height: 16, color: '#34d399' }} />
              </div>
              <label style={{ ...labelStyle, margin: 0, color: '#34d399' }}>Education</label>
            </div>
            <textarea name="education" value={formData.education} onChange={handleChange} rows={3}
              style={{ ...inputStyle, resize: 'vertical' }}
              placeholder="B.Tech in Computer Science, ABC University (2016-2020)"
              onFocus={e => (e.target.style.borderColor = 'rgba(52,211,153,0.4)')}
              onBlur={e => (e.target.style.borderColor = 'rgba(124,58,237,0.25)')} />
          </div>

          <button type="submit" disabled={saving}
            style={{ width: '100%', background: 'linear-gradient(135deg, #7c3aed, #5b21b6)', color: 'white', padding: '16px', borderRadius: 14, fontWeight: 800, fontSize: 15, border: 'none', cursor: saving ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: '0 6px 24px rgba(124,58,237,0.5)', fontFamily: "'Plus Jakarta Sans', sans-serif", opacity: saving ? 0.7 : 1, transition: 'all 0.15s' }}
            onMouseEnter={e => { if (!saving) (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 32px rgba(124,58,237,0.7)' }}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 24px rgba(124,58,237,0.5)'}>
            <Save style={{ width: 18, height: 18 }} />
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </form>
      </div>
    </div>
  );
}
