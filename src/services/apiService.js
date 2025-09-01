import axios from 'axios';

// Base API configuration
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Mock data
const mockData = {
    users: [
        {
            id: '1',
            username: 'Test User',
            email: 'test@example.com',
            role: 'admin'
        }
    ],
    jes: [
        {
            id: 'JE001',
            name: 'Rahul Kumar',
            jeId: 'JE/2025/001',
            contact: '+91 98765 43210',
            email: 'rahul.k@example.com',
            devicesAssigned: 15,
            linemenAssigned: 4,
            status: 'Active',
            isActive: true,
            region: 'North'
        },
        {
            id: 'JE002',
            name: 'Amit Shah',
            jeId: 'JE/2025/002',
            contact: '+91 98765 43211',
            email: 'amit.s@example.com',
            devicesAssigned: 12,
            linemenAssigned: 3,
            status: 'Active',
            isActive: true,
            region: 'South'
        }
    ],
    devices: [
        {
            id: 'DEV001',
            location: 'Sector 7, Block A',
            coordinates: { lat: 28.5355, lng: 77.3910 },
            je: 'Rahul Kumar',
            lineman: 'Suresh Singh',
            status: 'Online',
            bypass: false,
            lastMaintenance: '2025-08-15'
        },
        {
            id: 'DEV002',
            location: 'Sector 12, Market',
            coordinates: { lat: 28.5245, lng: 77.3867 },
            je: 'Amit Shah',
            lineman: 'Rakesh Kumar',
            status: 'Offline',
            bypass: true,
            lastMaintenance: '2025-08-10'
        }
    ],
    linemen: [
        {
            id: 'LM001',
            name: 'Suresh Singh',
            contact: '+91 98765 43212',
            jeId: 'JE001',
            status: 'Active',
            assignedDevices: ['DEV001']
        },
        {
            id: 'LM002',
            name: 'Rakesh Kumar',
            contact: '+91 98765 43213',
            jeId: 'JE002',
            status: 'Active',
            assignedDevices: ['DEV002']
        }
    ],
    workHistory: [
        {
            id: 'WH001',
            date: '2025-08-22',
            deviceId: 'DEV001',
            action: 'Maintenance',
            je: 'Rahul Kumar',
            lineman: 'Suresh Singh',
            remarks: 'Regular maintenance check completed',
            status: 'Completed'
        }
    ]
};

// Request interceptor for adding auth token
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

// Simulate network delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Error handler
const handleError = (error) => {
    const message = error.response?.data?.message || error.message || 'An error occurred';
    throw new Error(message);
};

// API Functions
export const apiService = {
    // Auth endpoints
    auth: {
        async login(email, password) {
            await delay(800);
            const user = mockData.users.find(u => u.email === email);
            if (user && password === 'password123') {
                const token = 'mock-jwt-token';
                localStorage.setItem('token', token);
                return { user, token };
            }
            throw new Error('Invalid credentials');
        },

        async logout() {
            await delay(300);
            localStorage.removeItem('token');
            return { success: true };
        },

        async resetPassword(email) {
            await delay(1000);
            const user = mockData.users.find(u => u.email === email);
            if (!user) throw new Error('User not found');
            return { success: true, message: 'Password reset link sent' };
        }
    },

    // JE endpoints
    je: {
        async getAll() {
            await delay(800);
            return mockData.jes;
        },

        async getById(id) {
            await delay(500);
            const je = mockData.jes.find(je => je.id === id);
            if (!je) throw new Error('JE not found');
            return je;
        },

        async update(id, data) {
            await delay(1000);
            const index = mockData.jes.findIndex(je => je.id === id);
            if (index === -1) throw new Error('JE not found');
            mockData.jes[index] = { ...mockData.jes[index], ...data };
            return mockData.jes[index];
        },

        async toggleStatus(id) {
            await delay(500);
            const je = mockData.jes.find(je => je.id === id);
            if (!je) throw new Error('JE not found');
            je.isActive = !je.isActive;
            je.status = je.isActive ? 'Active' : 'Inactive';
            return je;
        }
    },

    // Device endpoints
    devices: {
        async getAll() {
            await delay(800);
            return mockData.devices;
        },

        async getById(id) {
            await delay(500);
            const device = mockData.devices.find(d => d.id === id);
            if (!device) throw new Error('Device not found');
            return device;
        },

        async toggleBypass(id) {
            await delay(500);
            const device = mockData.devices.find(d => d.id === id);
            if (!device) throw new Error('Device not found');
            device.bypass = !device.bypass;
            return device;
        },

        async assignLineman(deviceId, linemanId) {
            await delay(1000);
            const device = mockData.devices.find(d => d.id === deviceId);
            const lineman = mockData.linemen.find(l => l.id === linemanId);
            if (!device || !lineman) throw new Error('Device or Lineman not found');
            device.lineman = lineman.name;
            return device;
        }
    },

    // Work History endpoints
    workHistory: {
        async getAll() {
            await delay(800);
            return mockData.workHistory;
        },

        async getByDevice(deviceId) {
            await delay(500);
            return mockData.workHistory.filter(h => h.deviceId === deviceId);
        },

        async getByJE(jeId) {
            await delay(500);
            const je = mockData.jes.find(je => je.id === jeId);
            if (!je) throw new Error('JE not found');
            return mockData.workHistory.filter(h => h.je === je.name);
        },

        async add(historyData) {
            await delay(1000);
            const newHistory = {
                id: `WH${mockData.workHistory.length + 1}`.padStart(6, '0'),
                date: new Date().toISOString().split('T')[0],
                ...historyData
            };
            mockData.workHistory.push(newHistory);
            return newHistory;
        }
    },

    // Lineman endpoints
    linemen: {
        async getByJE(jeId) {
            await delay(500);
            return mockData.linemen.filter(l => l.jeId === jeId);
        },

        async getAvailable(jeId) {
            await delay(500);
            return mockData.linemen.filter(l => 
                l.jeId === jeId && 
                l.status === 'Active' && 
                l.assignedDevices.length < 3
            );
        }
    }
};

// Export the axios instance for custom uses
export default api;
