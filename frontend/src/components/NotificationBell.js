import React, { useState, useEffect, useCallback } from 'react';
import { Bell, Check } from 'lucide-react';
import { notificationService } from '../services/api';

const NotificationBell = ({ userType, userId }) => {
    const [notifications, setNotifications] = useState([]);
    const [showDropdown, setShowDropdown] = useState(false);
    const unreadCount = notifications.filter(n => !n.isRead).length;

    const fetchNotifications = useCallback(async () => {
        try {
            const res = await notificationService.getUserNotifications(userType, userId);
            setNotifications(res.data);
        } catch (err) {
            console.error('Error fetching notifications:', err);
        }
    }, [userType, userId]);

    useEffect(() => {
        if (userId && userType) {
            fetchNotifications();
            const interval = setInterval(fetchNotifications, 30000); // Poll every 30s
            return () => clearInterval(interval);
        }
    }, [userId, userType, fetchNotifications]);

    const handleMarkAsRead = async (id) => {
        try {
            await notificationService.markAsRead(id);
            fetchNotifications();
        } catch (err) {
            console.error('Error marking as read:', err);
        }
    };

    return (
        <div style={{ position: 'relative' }}>
            <button
                onClick={() => setShowDropdown(!showDropdown)}
                style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', position: 'relative' }}
            >
                <Bell size={24} />
                {unreadCount > 0 && (
                    <span style={{
                        position: 'absolute', top: -4, right: -4, background: '#f43f5e',
                        color: 'white', borderRadius: '50%', width: '18px', height: '18px',
                        fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: 'bold', border: '2px solid #0f172a'
                    }}>
                        {unreadCount}
                    </span>
                )}
            </button>

            {showDropdown && (
                <div className="glass-card" style={{
                    position: 'absolute', right: 0, top: '40px', width: '300px',
                    maxHeight: '400px', overflowY: 'auto', zIndex: 1000, padding: '16px'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                        <h4 style={{ margin: 0 }}>Notifications</h4>
                    </div>
                    {notifications.length === 0 ? (
                        <p style={{ fontSize: '14px', color: '#64748b', textAlign: 'center' }}>No notifications</p>
                    ) : (
                        notifications.map(n => (
                            <div key={n.id} style={{
                                padding: '12px', borderRadius: '8px', background: n.isRead ? 'transparent' : 'rgba(14, 165, 233, 0.1)',
                                marginBottom: '8px', border: '1px solid rgba(255,255,255,0.05)', position: 'relative'
                            }}>
                                <p style={{ fontSize: '13px', margin: '0 0 4px 0', color: n.isRead ? '#94a3b8' : '#e2e8f0' }}>{n.message}</p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '11px', color: '#64748b' }}>{new Date(n.createdAt).toLocaleTimeString()}</span>
                                    {!n.isRead && (
                                        <button
                                            onClick={() => handleMarkAsRead(n.id)}
                                            style={{ background: 'none', border: 'none', color: '#0ea5e9', cursor: 'pointer' }}
                                        >
                                            <Check size={14} />
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
};

export default NotificationBell;
