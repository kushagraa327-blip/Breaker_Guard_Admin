const mockDevices = [
    {
        id: 'DEV001',
        location: 'Sector 7, Block A',
        coordinates: { lat: 28.5355, lng: 77.3910 },
        je: 'Rahul Kumar',
        lineman: 'Suresh Singh',
        status: 'Online',
        bypass: false
    },
    {
        id: 'DEV002',
        location: 'Sector 12, Market',
        coordinates: { lat: 28.5245, lng: 77.3867 },
        je: 'Amit Shah',
        lineman: 'Rakesh Kumar',
        status: 'Offline',
        bypass: true
    },
    {
        id: 'DEV003',
        location: 'Main Street, Block D',
        coordinates: { lat: 28.5298, lng: 77.4126 },
        je: 'Rahul Kumar',
        lineman: 'Mahesh Yadav',
        status: 'Online',
        bypass: false
    },
    {
        id: 'DEV004',
        location: 'Industrial Area',
        coordinates: { lat: 28.5198, lng: 77.3859 },
        je: 'Priya Sharma',
        lineman: 'Rajesh Kumar',
        status: 'Maintenance',
        bypass: false
    },
    {
        id: 'DEV005',
        location: 'Residential Complex',
        coordinates: { lat: 28.5312, lng: 77.4023 },
        je: 'Amit Shah',
        lineman: 'Suresh Singh',
        status: 'Online',
        bypass: false
    }
];

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const deviceService = {
    async getDevices() {
        await delay(800);
        return mockDevices;
    },

    async toggleBypass(deviceId, bypass) {
        await delay(500);
        const device = mockDevices.find(d => d.id === deviceId);
        if (device) {
            device.bypass = bypass;
        }
        return device;
    },

    async getUniqueJEs() {
        return [...new Set(mockDevices.map(device => device.je))];
    },

    async getUniqueLocations() {
        return [...new Set(mockDevices.map(device => device.location))];
    }
};
