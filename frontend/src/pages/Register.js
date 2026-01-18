import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Activity, User, Mail, Lock, Phone, Stethoscope } from 'lucide-react';
import { patientService } from '../services/api';

const Register = () => {
    const [role, setRole] = useState('PATIENT');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        contactInfo: '',
        insuranceDetails: '',
        healthStatus: ''
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                name: formData.name,
                email: formData.email,
                passwordHash: formData.password,
                contactInfo: formData.contactInfo,
                insuranceDetails: formData.insuranceDetails,
                healthStatus: formData.healthStatus
            };

            await patientService.register(payload, role);

            setSuccess(true);
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            const message = err.response?.data?.message || err.message || 'Registration failed';
            setError(message.includes('exists') ? 'Email already exists' : 'Registration failed: ' + message);
        }
    };

    return (
        <div className="container" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 0' }}>
            <div className="glass-card" style={{ padding: '40px', width: '100%', maxWidth: '400px' }}>
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                        <Activity color="#0ea5e9" size={32} />
                        <span style={{ fontSize: '24px', fontWeight: '800' }}>MediConnect</span>
                    </div>
                    <h2 style={{ fontSize: '20px', fontWeight: '600' }}>Create Account</h2>
                    <p style={{ color: '#94a3b8', fontSize: '14px', marginTop: '8px' }}>Join as a {role.toLowerCase()}</p>
                </div>

                <div style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
                    <button
                        type="button"
                        onClick={() => setRole('PATIENT')}
                        style={{
                            flex: 1, padding: '10px',
                            background: role === 'PATIENT' ? '#0ea5e9' : 'var(--glass)',
                            color: 'white', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                            border: 'none', cursor: 'pointer'
                        }}
                    >
                        <User size={18} /> Patient
                    </button>
                    <button
                        type="button"
                        onClick={() => setRole('DOCTOR')}
                        style={{
                            flex: 1, padding: '10px',
                            background: role === 'DOCTOR' ? '#6366f1' : 'var(--glass)',
                            color: 'white', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                            border: 'none', cursor: 'pointer'
                        }}
                    >
                        <Stethoscope size={18} /> Doctor
                    </button>
                </div>

                {error && <div style={{ color: '#f43f5e', background: 'rgba(244,63,94,0.1)', padding: '10px', borderRadius: '8px', marginBottom: '20px', fontSize: '14px', textAlign: 'center' }}>{error}</div>}
                {success && <div style={{ color: '#10b981', background: 'rgba(16,185,129,0.1)', padding: '10px', borderRadius: '8px', marginBottom: '20px', fontSize: '14px', textAlign: 'center' }}>Registration successful! Redirecting to login...</div>}

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '16px' }}>
                        <InputGroup icon={<User size={16} />} label="Full Name" name="name" value={formData.name} onChange={handleChange} required />
                    </div>

                    <div style={{ marginBottom: '16px' }}>
                        <InputGroup icon={<Mail size={16} />} label="Email Address" type="email" name="email" value={formData.email} onChange={handleChange} required />
                    </div>

                    <div style={{ marginBottom: '24px' }}>
                        <InputGroup icon={<Lock size={16} />} label="Password" type="password" name="password" value={formData.password} onChange={handleChange} required />
                    </div>

                    {role === 'PATIENT' && (
                        <>
                            <div style={{ marginBottom: '16px' }}>
                                <InputGroup icon={<Phone size={16} />} label="Contact Number" name="contactInfo" value={formData.contactInfo} onChange={handleChange} required />
                            </div>
                            <div style={{ marginBottom: '16px' }}>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#94a3b8' }}>Insurance Details</label>
                                <textarea name="insuranceDetails" value={formData.insuranceDetails} onChange={handleChange} style={{ width: '100%', minHeight: '80px' }} placeholder="Enter insurance provider and policy number..."></textarea>
                            </div>
                            <div style={{ marginBottom: '24px' }}>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#94a3b8' }}>Current Health Status</label>
                                <textarea name="healthStatus" value={formData.healthStatus} onChange={handleChange} style={{ width: '100%', minHeight: '80px' }} placeholder="Brief overview of health history..."></textarea>
                            </div>
                        </>
                    )}

                    <button type="submit" className="btn-primary" style={{ width: '100%', padding: '12px', background: role === 'PATIENT' ? '#0ea5e9' : '#6366f1' }}>
                        Create {role.charAt(0) + role.slice(1).toLowerCase()} Account
                    </button>
                </form>

                <p style={{ marginTop: '24px', textAlign: 'center', fontSize: '14px', color: '#94a3b8' }}>
                    Already have an account? <Link to="/login" style={{ color: '#0ea5e9', textDecoration: 'none' }}>Login</Link>
                </p>
            </div>
        </div>
    );
};

const InputGroup = ({ icon, label, type = "text", name, value, onChange, required = false }) => (
    <div>
        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#94a3b8' }}>{label}</label>
        <div style={{ position: 'relative' }}>
            {icon && <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }}>{icon}</div>}
            <input
                type={type}
                name={name}
                required={required}
                style={{ width: '100%', paddingLeft: icon ? '40px' : '15px' }}
                value={value}
                onChange={onChange}
            />
        </div>
    </div>
);

export default Register;
