import { useEffect, useState } from 'react';
import { getUser, updateUser } from '../services/api';

export default function ProfilePage() {
  const [profile, setProfile] = useState({ username: '', email: '', name: { firstname: '', lastname: '' } });
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  useEffect(() => { let active = true; getUser().then((data) => active && setProfile(data)).catch(() => {}).finally(() => active && setLoading(false)); return () => { active = false; }; }, []);
  const handleChange = (event) => { const { name, value } = event.target; setProfile((current) => name in current.name ? { ...current, name: { ...current.name, [name]: value } } : { ...current, [name]: value }); };
  const handleSubmit = async (event) => { event.preventDefault(); const updated = await updateUser(profile.id || 1, profile); setProfile(updated); setSaved(true); };
  if (loading) return <main className="page"><p className="status">Loading profile…</p></main>;
  return <main className="page narrow"><p className="eyebrow">ACCOUNT</p><h1>Your profile</h1><form className="profile-form" onSubmit={handleSubmit}><label>First name<input name="firstname" value={profile.name.firstname || ''} onChange={handleChange} /></label><label>Last name<input name="lastname" value={profile.name.lastname || ''} onChange={handleChange} /></label><label>Username<input name="username" value={profile.username || ''} onChange={handleChange} /></label><label>Email<input type="email" name="email" value={profile.email || ''} onChange={handleChange} /></label><button className="button" type="submit">Save changes</button>{saved && <p className="success">Profile updated.</p>}</form></main>;
}
