import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Users, BarChart, ArrowLeft, CheckCircle, X, Save, Share2, ClipboardList, Pill } from 'lucide-react';
import { doctorService, patientService } from '../services/api';
import NotificationBell from '../components/NotificationBell';

const DoctorDashboard = () => {
    const [activeTab, setActiveTab] = useState('consultations');
    const [consultations, setConsultations] = useState([]);
    const [analytics, setAnalytics] = useState({
        recoveryRate: '85%',
        readmissionRate: '5%',
        totalPatients: 0,
        monthlyConsultations: 0
    });
    const [loading, setLoading] = useState(true);
    const [showEhrModal, setShowEhrModal] = useState(false);
    const [showPrescriptionModal, setShowPrescriptionModal] = useState(false);
    const [showLogsModal, setShowLogsModal] = useState(false);
    const [auditLogs, setAuditLogs] = useState([]);
    const [selectedPatient, setSelectedPatient] = useState(null);

    // EHR Form State
    const [diagnosis, setDiagnosis] = useState('');
    const [labResults, setLabResults] = useState('');

    // Prescription Form State
    const [medicationList, setMedicationList] = useState('');
    const [dosage, setDosage] = useState('');

    const doctorId = localStorage.getItem('userId');
    const navigate = useNavigate();

    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const [apptRes, , reportsRes] = await Promise.all([
                doctorService.getAppointments(doctorId),
                patientService.getDoctors(),
                doctorService.getAnalytics()
            ]);
            setConsultations(apptRes.data);
            // analytics are static in mock reports usually, but let's update if data exists
            if (reportsRes.data.length > 0) {
                const latest = reportsRes.data[0];
                setAnalytics(prev => ({
                    ...prev,
                    recoveryRate: `${latest.recoveryRate}%`,
                    readmissionRate: `${latest.readmissionRate}%`
                }));
            }
        } catch (err) {
            console.error('Error fetching dashboard data:', err);
        } finally {
            setLoading(false);
        }
    }, [doctorId]);

    useEffect(() => {
        if (!doctorId) {
            navigate('/login');
            return;
        }
        fetchData();
    }, [doctorId, navigate, fetchData]);

    const handleUpdateStatus = async (id, status) => {
        try {
            await doctorService.updateAppointmentStatus(id, status);
            fetchData();
        } catch (err) {
            alert('Error updating status');
        }
    };

    const handleAddRecord = async (e) => {
        e.preventDefault();
        try {
            await doctorService.addHealthRecord({
                patientId: selectedPatient.patientId,
                diagnosis,
                labResults,
                updatedDate: new Date().toISOString().split('T')[0]
            });
            setShowEhrModal(false);
            setDiagnosis('');
            setLabResults('');
            alert('Record saved and audit log generated!');
        } catch (err) {
            alert('Error adding health record');
        }
    };

    const handleAddPrescription = async (e) => {
        e.preventDefault();
        try {
            await doctorService.addPrescription({
                patientId: selectedPatient.patientId,
                medicationList,
                dosage,
                status: 'ACTIVE',
                adherenceStatus: 'PENDING'
            });
            setShowPrescriptionModal(false);
            setMedicationList('');
            setDosage('');
            alert('E-Prescription generated successfully!');
        } catch (err) {
            alert('Error generating prescription');
        }
    };

    const handleFetchLogs = async (recordId) => {
        try {
            const res = await doctorService.getAuditLogs(recordId);
            setAuditLogs(res.data);
            setShowLogsModal(true);
        } catch (err) {
            alert('Error fetching audit logs');
        }
    };

    const handleSendToPharmacy = (patientId, medication) => {
        // Mock pharmacy integration
        alert(`Order for ${medication} sent to Central Pharmacy for Patient #${patientId}`);
    };

    if (loading) return <div className="container" style={{ padding: '40px' }}>Loading...</div>;

    return (
        <div className="container" style={{ padding: '40px 0' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <Link to="/" style={{ color: '#94a3b8' }}><ArrowLeft /></Link>
                    <h1>Doctor Dashboard</h1>
                </div>
                <NotificationBell userType="DOCTOR" userId={doctorId} />
            </div>

            <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
                <Tab icon={<Users size={18} />} label="Consultations" active={activeTab === 'consultations'} onClick={() => setActiveTab('consultations')} />
                <Tab icon={<BarChart size={18} />} label="Analytics" active={activeTab === 'analytics'} onClick={() => setActiveTab('analytics')} />
            </div>

            <div className="glass-card" style={{ padding: '32px' }}>
                {activeTab === 'consultations' && (
                    <div>
                        <h2 style={{ marginBottom: '24px' }}>Assigned Consultations</h2>
                        <div style={{ display: 'grid', gap: '16px' }}>
                            {consultations.length === 0 ? <p style={{ color: '#64748b' }}>No consultations found.</p> : consultations.map(item => (
                                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '20px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    <div>
                                        <div style={{ fontWeight: '600', fontSize: '18px' }}>Patient #{item.patientId}</div>
                                        <div style={{ fontSize: '14px', color: '#94a3b8' }}>{new Date(item.dateTime).toLocaleString()} • {item.status}</div>
                                    </div>
                                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                        <div style={{ fontSize: '12px', color: '#6366f1', fontWeight: '700', padding: '4px 8px', background: 'rgba(99,102,241,0.1)', borderRadius: '4px' }}>{item.mode}</div>
                                        {item.status !== 'COMPLETED' && (
                                            <button
                                                onClick={() => handleUpdateStatus(item.id, 'COMPLETED')}
                                                className="btn-primary"
                                                style={{ padding: '6px 12px', fontSize: '14px', background: '#10b981' }}
                                            >
                                                Complete
                                            </button>
                                        )}
                                        <button
                                            onClick={() => { setSelectedPatient(item); setShowEhrModal(true); }}
                                            style={{ background: 'transparent', border: '1px solid #10b981', color: '#10b981', padding: '6px 12px', fontSize: '14px', borderRadius: '8px' }}
                                        >
                                            Update EHR
                                        </button>
                                        <button
                                            onClick={() => { setSelectedPatient(item); setShowPrescriptionModal(true); }}
                                            style={{ background: 'transparent', border: '1px solid #6366f1', color: '#6366f1', padding: '6px 12px', fontSize: '14px', borderRadius: '8px' }}
                                        >
                                            Prescribe
                                        </button>
                                        <button
                                            onClick={() => handleSendToPharmacy(item.patientId, "Standard Medication Set")}
                                            style={{ background: 'transparent', border: '1px solid #0ea5e9', color: '#0ea5e9', padding: '6px 12px', fontSize: '14px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}
                                        >
                                            <Share2 size={14} /> Pharmacy
                                        </button>
                                        <button
                                            onClick={() => handleFetchLogs(item.id)}
                                            style={{ background: 'transparent', border: '1px solid #94a3b8', color: '#94a3b8', padding: '6px 12px', fontSize: '14px', borderRadius: '8px' }}
                                        >
                                            <ClipboardList size={14} /> Logs
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'analytics' && (
                    <div>
                        <h2 style={{ marginBottom: '24px' }}>Health Analytics</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
                            <StatCard title="Consultation Count" value={consultations.length} icon={<Users color="#0ea5e9" />} />
                            <StatCard title="Recovery Rate" value={analytics.recoveryRate} icon={<CheckCircle color="#10b981" />} />
                            <StatCard title="Readmission" value={analytics.readmissionRate} icon={<BarChart color="#f43f5e" />} />
                        </div>
                    </div>
                )}
            </div>

            {/* Modal for EHR Update */}
            {showEhrModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
                    <div className="glass-card" style={{ padding: '32px', width: '100%', maxWidth: '450px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                            <h3>Update Patient EHR</h3>
                            <button onClick={() => setShowEhrModal(false)} style={{ background: 'none', border: 'none', color: '#94a3b8' }}><X /></button>
                        </div>
                        <p style={{ marginBottom: '16px', color: '#94a3b8' }}>Patient ID: {selectedPatient?.patientId}</p>
                        <form onSubmit={handleAddRecord}>
                            <div style={{ marginBottom: '16px' }}>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Diagnosis</label>
                                <textarea required style={{ width: '100%' }} value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} placeholder="Enter diagnosis..."></textarea>
                            </div>
                            <div style={{ marginBottom: '24px' }}>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Lab Results</label>
                                <textarea required style={{ width: '100%' }} value={labResults} onChange={(e) => setLabResults(e.target.value)} placeholder="Enter results..."></textarea>
                            </div>
                            <button type="submit" className="btn-primary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                <Save size={18} /> Save Record
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal for Prescription Generation */}
            {showPrescriptionModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
                    <div className="glass-card" style={{ padding: '32px', width: '100%', maxWidth: '450px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                            <h3>Generate E-Prescription</h3>
                            <button onClick={() => setShowPrescriptionModal(false)} style={{ background: 'none', border: 'none', color: '#94a3b8' }}><X /></button>
                        </div>
                        <p style={{ marginBottom: '16px', color: '#94a3b8' }}>Patient ID: {selectedPatient?.patientId}</p>
                        <form onSubmit={handleAddPrescription}>
                            <div style={{ marginBottom: '16px' }}>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Medication List</label>
                                <textarea required style={{ width: '100%' }} value={medicationList} onChange={(e) => setMedicationList(e.target.value)} placeholder="Enter medications (e.g. Paracetamol 500mg, Amoxicillin 250mg)..."></textarea>
                            </div>
                            <div style={{ marginBottom: '24px' }}>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Dosage Instructions</label>
                                <input required style={{ width: '100%' }} value={dosage} onChange={(e) => setDosage(e.target.value)} placeholder="e.g. 1-0-1 after meals, for 5 days" />
                            </div>
                            <button type="submit" className="btn-primary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', background: '#6366f1' }}>
                                <Pill size={18} /> Generate Prescription
                            </button>
                        </form>
                    </div>
                </div>
            )}
            {showLogsModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
                    <div className="glass-card" style={{ padding: '32px', width: '100%', maxWidth: '600px', maxHeight: '80vh', overflowY: 'auto' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                            <h3>EHR Audit Trails</h3>
                            <button onClick={() => setShowLogsModal(false)} style={{ background: 'none', border: 'none', color: '#94a3b8' }}><X /></button>
                        </div>
                        <div style={{ display: 'grid', gap: '12px' }}>
                            {auditLogs.length === 0 ? <p style={{ color: '#64748b' }}>No clinical audits found for this record.</p> : auditLogs.map(log => (
                                <div key={log.id} style={{ padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,165,0,0.03)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                        <span style={{ fontWeight: '600', color: '#f59e0b' }}>{log.action}</span>
                                        <span style={{ fontSize: '12px', color: '#64748b' }}>{new Date(log.actionDate).toLocaleString()}</span>
                                    </div>
                                    <p style={{ fontSize: '14px', margin: 0 }}>{log.details}</p>
                                    <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '8px' }}>Doctor ID: {log.doctorId}</div>
                                </div>
                            ))}
                        </div>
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
            background: active ? '#6366f1' : 'rgba(255,255,255,0.05)',
            color: active ? 'white' : '#94a3b8',
            borderRadius: '12px',
            border: active ? '1px solid transparent' : '1px solid rgba(255,255,255,0.05)'
        }}
    >
        {icon} {label}
    </button>
);

const StatCard = ({ title, value, icon }) => (
    <div style={{ padding: '24px', background: 'rgba(255,255,255,0.03)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
            <span style={{ color: '#94a3b8', fontSize: '14px' }}>{title}</span>
            {icon}
        </div>
        <div style={{ fontSize: '32px', fontWeight: '700' }}>{value}</div>
    </div>
);

export default DoctorDashboard;
