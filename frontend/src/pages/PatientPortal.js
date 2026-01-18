import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Calendar, FileText, Pill, ArrowLeft, Plus, X, User, Save } from 'lucide-react';
import NotificationBell from '../components/NotificationBell';
import api, { patientService } from '../services/api';

const PatientPortal = () => {
    const [activeTab, setActiveTab] = useState('appointments');
    const [appointments, setAppointments] = useState([]);
    const [prescriptions, setPrescriptions] = useState([]);
    const [records, setRecords] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showBookModal, setShowBookModal] = useState(false);

    // Booking Form State
    const [selectedDoctor, setSelectedDoctor] = useState('');
    const [dateTime, setDateTime] = useState('');
    const [mode, setMode] = useState('IN_PERSON');

    // Profile State
    const [profileForm, setProfileForm] = useState({
        name: '',
        contactInfo: '',
        insuranceDetails: '',
        healthStatus: ''
    });

    const userId = localStorage.getItem('userId');
    const navigate = useNavigate();

    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const [apptsRes, prescRes, recordsRes, docsRes, patientRes] = await Promise.all([
                patientService.getMyAppointments(userId),
                patientService.getPrescriptions(userId),
                patientService.getHealthRecords(userId),
                patientService.getDoctors(),
                api.get(`/patients/${userId}`)
            ]);
            setAppointments(apptsRes.data);
            setPrescriptions(prescRes.data);
            setRecords(recordsRes.data);
            setDoctors(docsRes.data);
            setProfileForm({
                name: patientRes.data.name || '',
                contactInfo: patientRes.data.contactInfo || '',
                insuranceDetails: patientRes.data.insuranceDetails || '',
                healthStatus: patientRes.data.healthStatus || ''
            });
        } catch (err) {
            console.error('Error fetching data:', err);
        } finally {
            setLoading(false);
        }
    }, [userId]);

    useEffect(() => {
        if (!userId) {
            navigate('/login');
            return;
        }
        fetchData();
    }, [userId, navigate, fetchData]);

    const handleBook = async (e) => {
        e.preventDefault();
        try {
            await patientService.bookAppointment({
                patientId: parseInt(userId),
                doctorId: parseInt(selectedDoctor),
                dateTime: dateTime,
                mode: mode,
                status: 'SCHEDULED'
            });
            setShowBookModal(false);
            fetchData(); // Refresh
        } catch (err) {
            alert('Error booking appointment');
        }
    };

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        try {
            await patientService.updateProfile(userId, profileForm);
            alert('Profile updated successfully!');
            fetchData();
        } catch (err) {
            alert('Error updating profile');
        }
    };

    const handleUpdateAdherence = async (prescriptionId, status) => {
        try {
            await patientService.updateAdherence(prescriptionId, status);
            fetchData();
        } catch (err) {
            alert('Error updating adherence status');
        }
    };

    if (loading) return <div className="container" style={{ padding: '40px' }}>Loading...</div>;

    return (
        <div className="container" style={{ padding: '40px 0' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <Link to="/" style={{ color: '#94a3b8' }}><ArrowLeft /></Link>
                    <h1>Patient Portal</h1>
                </div>
                <NotificationBell userType="PATIENT" userId={userId} />
            </div>

            <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
                <Tab icon={<Calendar size={18} />} label="Appointments" active={activeTab === 'appointments'} onClick={() => setActiveTab('appointments')} />
                <Tab icon={<Pill size={18} />} label="Prescriptions" active={activeTab === 'prescriptions'} onClick={() => setActiveTab('prescriptions')} />
                <Tab icon={<FileText size={18} />} label="Health Records" active={activeTab === 'records'} onClick={() => setActiveTab('records')} />
                <Tab icon={<User size={18} />} label="Profile" active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} />
            </div>

            <div className="glass-card" style={{ padding: '32px' }}>
                {activeTab === 'appointments' && (
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <h2>Your Appointments</h2>
                            <button className="btn-primary" onClick={() => setShowBookModal(true)} style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Plus size={18} /> Book New
                            </button>
                        </div>
                        <Grid data={appointments} type="appointment" doctors={doctors} />
                    </div>
                )}

                {activeTab === 'prescriptions' && (
                    <div>
                        <h2 style={{ marginBottom: '24px' }}>Your Prescriptions</h2>
                        <Grid data={prescriptions} type="prescription" handleUpdateAdherence={handleUpdateAdherence} />
                    </div>
                )}

                {activeTab === 'records' && (
                    <div>
                        <h2 style={{ marginBottom: '24px' }}>Medical History</h2>
                        <Grid data={records} type="record" />
                    </div>
                )}

                {activeTab === 'profile' && (
                    <div>
                        <h2 style={{ marginBottom: '24px' }}>Manage Profile</h2>
                        <form onSubmit={handleUpdateProfile} style={{ maxWidth: '500px' }}>
                            <div style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#94a3b8' }}>Full Name</label>
                                <input
                                    type="text"
                                    value={profileForm.name}
                                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                                    style={{ width: '100%' }}
                                    required
                                />
                            </div>
                            <div style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#94a3b8' }}>Contact Info</label>
                                <input
                                    type="text"
                                    value={profileForm.contactInfo}
                                    onChange={(e) => setProfileForm({ ...profileForm, contactInfo: e.target.value })}
                                    style={{ width: '100%' }}
                                    required
                                />
                            </div>
                            <div style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#94a3b8' }}>Insurance Details</label>
                                <textarea
                                    value={profileForm.insuranceDetails}
                                    onChange={(e) => setProfileForm({ ...profileForm, insuranceDetails: e.target.value })}
                                    style={{ width: '100%', minHeight: '80px' }}
                                />
                            </div>
                            <div style={{ marginBottom: '32px' }}>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#94a3b8' }}>Health Status</label>
                                <textarea
                                    value={profileForm.healthStatus}
                                    onChange={(e) => setProfileForm({ ...profileForm, healthStatus: e.target.value })}
                                    style={{ width: '100%', minHeight: '80px' }}
                                />
                            </div>
                            <button type="submit" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Save size={18} /> Update Profile
                            </button>
                        </form>
                    </div>
                )}
            </div>

            {/* Modal for Booking */}
            {showBookModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
                    <div className="glass-card" style={{ padding: '32px', width: '100%', maxWidth: '450px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                            <h3>Book Appointment</h3>
                            <button onClick={() => setShowBookModal(false)} style={{ background: 'none', border: 'none', color: '#94a3b8' }}><X /></button>
                        </div>
                        <form onSubmit={handleBook}>
                            <div style={{ marginBottom: '16px' }}>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Select Doctor</label>
                                <select required style={{ width: '100%' }} value={selectedDoctor} onChange={(e) => setSelectedDoctor(e.target.value)}>
                                    <option value="">Choose a doctor...</option>
                                    {doctors.map(d => <option key={d.id} value={d.id}>{d.name} ({d.specialization})</option>)}
                                </select>
                            </div>
                            <div style={{ marginBottom: '16px' }}>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Date & Time</label>
                                <input type="datetime-local" required style={{ width: '100%' }} value={dateTime} onChange={(e) => setDateTime(e.target.value)} />
                            </div>
                            <div style={{ marginBottom: '24px' }}>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Mode</label>
                                <select required style={{ width: '100%' }} value={mode} onChange={(e) => setMode(e.target.value)}>
                                    <option value="IN_PERSON">In Person</option>
                                    <option value="VIRTUAL">Virtual</option>
                                </select>
                            </div>
                            <button type="submit" className="btn-primary" style={{ width: '100%' }}>Confirm Booking</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

const Tab = ({ icon, label, active, onClick }) => (
    <button
        onClick={onClick}
        className="glass-card"
        style={{
            display: 'flex',
            alignItems: 'center', gap: '8px',
            padding: '12px 20px',
            background: active ? '#0ea5e9' : 'rgba(255,255,255,0.05)',
            color: active ? 'white' : '#94a3b8',
            borderRadius: '12px',
            border: active ? '1px solid transparent' : '1px solid rgba(255,255,255,0.05)'
        }}
    >
        {icon} {label}
    </button>
);

const Grid = ({ data, type, doctors = [], handleUpdateAdherence }) => {
    if (data.length === 0) return <div style={{ color: '#64748b', textAlign: 'center', padding: '40px 0' }}>No {type}s found.</div>;

    return (
        <div style={{ display: 'grid', gap: '16px' }}>
            {data.map(item => {
                const doctor = doctors.find(d => d.id === item.doctorId);
                return (
                    <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '16px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        {type === 'appointment' && (
                            <>
                                <div>
                                    <div style={{ fontWeight: '600' }}>{doctor ? doctor.name : `Dr. ID: ${item.doctorId}`}</div>
                                    <div style={{ fontSize: '14px', color: '#94a3b8' }}>{new Date(item.dateTime).toLocaleString()}</div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{ fontSize: '12px', color: '#0ea5e9', fontWeight: '700' }}>{item.mode}</div>
                                    <div style={{ fontSize: '14px', color: item.status === 'COMPLETED' ? '#10b981' : '#f59e0b' }}>{item.status}</div>
                                </div>
                            </>
                        )}
                        {type === 'prescription' && (
                            <>
                                <div>
                                    <div style={{ fontWeight: '600' }}>{item.medicationList}</div>
                                    <div style={{ fontSize: '14px', color: '#94a3b8' }}>{item.dosage}</div>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                                    <div style={{ alignSelf: 'center', color: item.status === 'ACTIVE' ? '#10b981' : '#94a3b8' }}>{item.status}</div>
                                    <div style={{ fontSize: '12px', color: item.adherenceStatus === 'TAKEN' ? '#10b981' : '#f59e0b', fontWeight: 'bold' }}>
                                        Adherence: {item.adherenceStatus}
                                    </div>
                                    {item.status === 'ACTIVE' && item.adherenceStatus !== 'TAKEN' && (
                                        <button
                                            onClick={() => handleUpdateAdherence(item.id, 'TAKEN')}
                                            style={{ padding: '4px 8px', fontSize: '11px', background: 'rgba(16,185,129,0.1)', color: '#10b981', border: '1px solid #10b981', borderRadius: '4px', cursor: 'pointer' }}
                                        >
                                            Mark as Taken
                                        </button>
                                    )}
                                </div>
                            </>
                        )}
                        {type === 'record' && (
                            <>
                                <div>
                                    <div style={{ fontWeight: '600' }}>{item.diagnosis}</div>
                                    <div style={{ fontSize: '14px', color: '#94a3b8' }}>{item.labResults}</div>
                                </div>
                                <div style={{ alignSelf: 'center', color: '#94a3b8' }}>{item.updatedDate}</div>
                            </>
                        )}
                    </div>
                );
            })}
        </div>
    );
};

export default PatientPortal;
