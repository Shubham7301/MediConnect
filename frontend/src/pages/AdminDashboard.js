import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BarChart, Activity, ArrowLeft, Download, ShieldCheck } from 'lucide-react';
import { adminService, api } from '../services/api';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('institutional');
    const [reports, setReports] = useState([]);
    const [allLogs, setAllLogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [analyticsRes, logsRes] = await Promise.all([
                adminService.getAnalytics(),
                api.get('/audit-logs/record/1') // Mocking "global" logs with record 1 logs for demo
            ]);
            setReports(analyticsRes.data);
            setAllLogs(logsRes.data);
        } catch (err) {
            console.error('Error fetching admin data:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleExport = async () => {
        try {
            const res = await adminService.exportComplianceReport();
            const blob = new Blob([res.data], { type: 'text/plain' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `compliance_report_${new Date().toISOString().split('T')[0]}.txt`;
            a.click();
        } catch (err) {
            alert('Error exporting report');
        }
    };

    if (loading) return <div className="container" style={{ padding: '40px' }}>Loading Admin Dashboard...</div>;

    const avgRecovery = reports.length > 0 ? (reports.reduce((acc, curr) => acc + curr.recoveryRate, 0) / reports.length).toFixed(1) : 0;
    const avgReadmission = reports.length > 0 ? (reports.reduce((acc, curr) => acc + curr.readmissionRate, 0) / reports.length).toFixed(1) : 0;

    return (
        <div className="container" style={{ padding: '60px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '48px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <Link to="/" style={{ color: '#94a3b8' }}><ArrowLeft /></Link>
                    <h1>Administrator Dashboard</h1>
                </div>
                <button className="btn-primary" onClick={handleExport} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Download size={18} /> Export Compliance Report
                </button>
            </div>

            <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
                <button
                    onClick={() => setActiveTab('institutional')}
                    style={{ padding: '10px 20px', background: activeTab === 'institutional' ? '#6366f1' : 'transparent', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: 'white', cursor: 'pointer' }}
                >
                    Institutional Reports
                </button>
                <button
                    onClick={() => setActiveTab('audits')}
                    style={{ padding: '10px 20px', background: activeTab === 'audits' ? '#6366f1' : 'transparent', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: 'white', cursor: 'pointer' }}
                >
                    Compliance Audits
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '48px' }}>
                <StatCard title="System Recovery Rate" value={`${avgRecovery}%`} icon={<Activity color="#10b981" />} trend="+2.4% from last month" />
                <StatCard title="Avg Readmission Rate" value={`${avgReadmission}%`} icon={<BarChart color="#f43f5e" />} trend="-0.8% from last month" />
                <StatCard title="Compliance Health" value="98%" icon={<ShieldCheck color="#6366f1" />} trend="Stable" />
            </div>

            <div className="glass-card" style={{ padding: '32px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                    <h2>Institutional Reports</h2>
                    <div style={{ display: 'flex', gap: '12px' }}>
                        <select style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: 'white' }}>
                            <option>Last 30 Days</option>
                            <option>Last Quarter</option>
                        </select>
                    </div>
                </div>

                {activeTab === 'institutional' && (
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ textAlign: 'left', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                    <th style={{ padding: '16px', color: '#94a3b8', fontWeight: '500' }}>Date</th>
                                    <th style={{ padding: '16px', color: '#94a3b8', fontWeight: '500' }}>Recovery Rate</th>
                                    <th style={{ padding: '16px', color: '#94a3b8', fontWeight: '500' }}>Readmission Rate</th>
                                    <th style={{ padding: '16px', color: '#94a3b8', fontWeight: '500' }}>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {reports.map((report) => (
                                    <tr key={report.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                        <td style={{ padding: '16px' }}>{report.generatedDate}</td>
                                        <td style={{ padding: '16px', fontWeight: '600' }}>{report.recoveryRate}%</td>
                                        <td style={{ padding: '16px', color: '#f43f5e' }}>{report.readmissionRate}%</td>
                                        <td style={{ padding: '16px' }}>
                                            <span style={{
                                                padding: '4px 12px', background: 'rgba(16, 185, 129, 0.1)',
                                                color: '#10b981', borderRadius: '20px', fontSize: '12px'
                                            }}>
                                                Compliant
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {activeTab === 'audits' && (
                    <div style={{ display: 'grid', gap: '12px' }}>
                        {allLogs.length === 0 ? <p style={{ color: '#64748b' }}>No clinical audits found for this period.</p> : allLogs.map(log => (
                            <div key={log.id} style={{ padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.01)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span style={{ fontWeight: '600', color: '#6366f1' }}>{log.action}</span>
                                    <span style={{ fontSize: '12px', color: '#64748b' }}>{new Date(log.actionDate).toLocaleString()}</span>
                                </div>
                                <p style={{ fontSize: '14px', margin: 0 }}>{log.details}</p>
                                <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '8px' }}>Responsible Party: Doctor #{log.doctorId}</div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

const StatCard = ({ title, value, icon, trend }) => (
    <div className="glass-card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
            <span style={{ color: '#94a3b8', fontSize: '14px' }}>{title}</span>
            {icon}
        </div>
        <div style={{ fontSize: '36px', fontWeight: '800', marginBottom: '8px', color: 'white' }}>{value}</div>
        <div style={{ fontSize: '12px', color: trend.startsWith('+') ? '#10b981' : (trend.startsWith('-') ? '#f43f5e' : '#94a3b8') }}>
            {trend}
        </div>
    </div>
);

export default AdminDashboard;
