import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Users, Calendar, Clipboard, ShieldCheck } from 'lucide-react';

const Home = () => {
    return (
        <div className="container" style={{ padding: '80px 0' }}>
            <header style={{ textAlign: 'center', marginBottom: '80px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '24px' }}>
                    <Activity size={40} color="#0ea5e9" />
                    <h1 style={{ fontSize: '48px', fontWeight: '800' }}>MediConnect</h1>
                </div>
                <p style={{ fontSize: '20px', color: '#94a3b8', maxWidth: '600px', margin: '0 auto' }}>
                    An integrated healthcare solution for patients and doctors. Streamlining registration, appointments, and medical records.
                </p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
                <div className="glass-card" style={{ padding: '40px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                        <Users size={32} color="#6366f1" />
                        <h2>Patient Portal</h2>
                    </div>
                    <p style={{ color: '#94a3b8', marginBottom: '24px', lineHeight: '1.6' }}>
                        Register or login to manage your health profile, book appointments, and access records securely.
                    </p>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <Link to="/register" className="btn-primary" style={{ flex: 1, textAlign: 'center', padding: '12px', textDecoration: 'none' }}>Register</Link>
                        <Link to="/login" className="btn-primary" style={{ flex: 1, textAlign: 'center', padding: '12px', textDecoration: 'none', background: 'transparent', border: '1px solid #0ea5e9' }}>Login</Link>
                    </div>
                </div>

                <div className="glass-card" style={{ padding: '40px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                        <Calendar size={32} color="#f43f5e" />
                        <h2>Doctor Dashboard</h2>
                    </div>
                    <p style={{ color: '#94a3b8', marginBottom: '24px', lineHeight: '1.6' }}>
                        Monitor your schedule, conduct virtual consultations, and update patient health records.
                    </p>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <Link to="/register" className="btn-primary" style={{ flex: 1, textAlign: 'center', padding: '12px', textDecoration: 'none', background: '#6366f1' }}>Register</Link>
                        <Link to="/login" className="btn-primary" style={{ flex: 1, textAlign: 'center', padding: '12px', textDecoration: 'none', background: 'transparent', border: '1px solid #6366f1' }}>Login</Link>
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '80px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
                <FeatureCard icon={<ShieldCheck size={24} color="#10b981" />} title="Secure EHR" desc="End-to-end encrypted health record management." />
                <FeatureCard icon={<Clipboard size={24} color="#f59e0b" />} title="Telehealth" desc="Integrated virtual and in-person consultation modes." />
                <FeatureCard icon={<Activity size={24} color="#0ea5e9" />} title="Analytics" desc="Insightful metrics on patient recovery trends." />
            </div>
        </div >
    );
};

const FeatureCard = ({ icon, title, desc }) => (
    <div className="glass-card" style={{ padding: '24px', textAlign: 'center' }}>
        <div style={{ marginBottom: '12px' }}>{icon}</div>
        <h3 style={{ marginBottom: '8px' }}>{title}</h3>
        <p style={{ fontSize: '14px', color: '#94a3b8' }}>{desc}</p>
    </div>
);

export default Home;
