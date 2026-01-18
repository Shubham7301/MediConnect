import axios from 'axios';

const API_BASE_URL = 'http://localhost:8123/api';

export const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export const patientService = {
    login: (credentials) => api.post('/auth/login', credentials),
    register: (data, role = 'PATIENT') =>
        role === 'PATIENT' ? api.post('/auth/register/patient', data) : api.post('/auth/register/doctor', data),
    getDoctors: () => api.get('/doctors'),
    getMyAppointments: (patientId) => api.get(`/appointments/patient/${patientId}`),
    getPrescriptions: (patientId) => api.get(`/prescriptions/patient/${patientId}`),
    getHealthRecords: (patientId) => api.get(`/health-records/patient/${patientId}`),
    bookAppointment: (appointmentData) => api.post('/appointments', appointmentData),
    updateProfile: (patientId, data) => api.put(`/patients/${patientId}`, data),
    updateAdherence: (prescriptionId, status) => api.patch(`/prescriptions/${prescriptionId}/adherence?status=${status}`),
};

export const doctorService = {
    getAppointments: (doctorId) => api.get(`/appointments/doctor/${doctorId}`),
    updateAppointmentStatus: (id, status) => api.patch(`/appointments/${id}/status?status=${status}`),
    addHealthRecord: (recordData) => api.post('/health-records', recordData),
    getAnalytics: () => api.get('/reports'),
    getAuditLogs: (recordId) => api.get(`/audit-logs/record/${recordId}`),
    addPrescription: (prescriptionData) => api.post('/prescriptions', prescriptionData),
};

export const notificationService = {
    getUserNotifications: (userType, userId) => api.get(`/notifications/${userType}/${userId}`),
    markAsRead: (id) => api.put(`/notifications/${id}/read`),
};

export const adminService = {
    getAnalytics: () => api.get('/admin/analytics'),
    exportComplianceReport: () => api.get('/admin/compliance-report'),
};

export default api;
