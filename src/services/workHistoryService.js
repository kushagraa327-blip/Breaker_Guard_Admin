const mockWorkHistory = [
    {
        id: 'WH001',
        date: '2025-08-22',
        deviceId: 'DEV001',
        action: 'Maintenance',
        je: 'Rahul Kumar',
        lineman: 'Suresh Singh',
        remarks: 'Regular maintenance check completed',
        status: 'Completed',
        location: 'Sector 7, Block A'
    },
    {
        id: 'WH002',
        date: '2025-08-21',
        deviceId: 'DEV002',
        action: 'Repair',
        je: 'Amit Shah',
        lineman: 'Rakesh Kumar',
        remarks: 'Fixed power supply issue',
        status: 'Completed',
        location: 'Sector 12, Market'
    },
    {
        id: 'WH003',
        date: '2025-08-22',
        deviceId: 'DEV003',
        action: 'Installation',
        je: 'Priya Sharma',
        lineman: 'Mahesh Yadav',
        remarks: 'New device installation',
        status: 'In Progress',
        location: 'Main Street, Block D'
    },
    {
        id: 'WH004',
        date: '2025-08-20',
        deviceId: 'DEV001',
        action: 'Emergency Repair',
        je: 'Rahul Kumar',
        lineman: 'Suresh Singh',
        remarks: 'Power fluctuation resolved',
        status: 'Completed',
        location: 'Sector 7, Block A'
    },
    {
        id: 'WH005',
        date: '2025-08-22',
        deviceId: 'DEV004',
        action: 'Inspection',
        je: 'Amit Shah',
        lineman: 'Rajesh Kumar',
        remarks: 'Routine inspection',
        status: 'Pending',
        location: 'Industrial Area'
    }
];

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const uniqueDevices = [...new Set(mockWorkHistory.map(record => record.deviceId))];
const uniqueJEs = [...new Set(mockWorkHistory.map(record => record.je))];

export const workHistoryService = {
    async getWorkHistory() {
        await delay(800);
        return mockWorkHistory;
    },

    async getUniqueDevices() {
        await delay(300);
        return uniqueDevices;
    },

    async getUniqueJEs() {
        await delay(300);
        return uniqueJEs;
    }
};
