const mockLinemen = [
    { id: 'LM001', name: 'Suresh Singh', region: 'North', jeId: 'JE001', available: true },
    { id: 'LM002', name: 'Rakesh Kumar', region: 'South', jeId: 'JE002', available: true },
    { id: 'LM003', name: 'Mahesh Yadav', region: 'North', jeId: 'JE001', available: true },
    { id: 'LM004', name: 'Rajesh Kumar', region: 'East', jeId: 'JE003', available: false },
    { id: 'LM005', name: 'Dinesh Yadav', region: 'West', jeId: 'JE002', available: true }
];

const mockRegions = {
    'North': ['Sector 7', 'Sector 8', 'Block A'],
    'South': ['Sector 12', 'Market Complex'],
    'East': ['Industrial Area', 'Township'],
    'West': ['Residential Complex', 'Mall Road']
};

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const assignmentService = {
    async getLinemanByJE(jeId) {
        await delay(300);
        return mockLinemen.filter(lineman => lineman.jeId === jeId && lineman.available);
    },

    async getJERegion(jeId) {
        await delay(300);
        const regions = {
            'JE001': 'North',
            'JE002': 'South',
            'JE003': 'East'
        };
        return regions[jeId] || '';
    },

    async assignDeviceToLineman(deviceId, linemanId) {
        await delay(800);
        // Simulate successful assignment
        return { success: true, message: 'Device assigned successfully' };
    }
};
