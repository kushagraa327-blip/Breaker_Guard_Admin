// Mock data for dashboard
const mockDashboardData = {
    totalDevices: 1250,
    onlineDevices: 875,
    totalJEs: 48,
    activeLinemen: 156,
    pendingTasks: 23
};

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const dashboardService = {
    async getDashboardStats() {
        await delay(800); // Simulate network delay
        return mockDashboardData;
    },
    
    async getRecentActivities() {
        await delay(600);
        return [
            { id: 1, type: 'device', action: 'Device offline', location: 'Sector 7', timestamp: '2h ago' },
            { id: 2, type: 'task', action: 'New task assigned', location: 'Block B', timestamp: '3h ago' },
            { id: 3, type: 'lineman', action: 'Task completed', location: 'Main Street', timestamp: '5h ago' }
        ];
    }
};
