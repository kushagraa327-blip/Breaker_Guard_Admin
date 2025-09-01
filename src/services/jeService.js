const mockJEs = [
    {
        id: 'JE001',
        name: 'Rahul Kumar',
        jeId: 'JE/2025/001',
        contact: '+91 98765 43210',
        email: 'rahul.k@example.com',
        devicesAssigned: 15,
        linemenAssigned: 4,
        status: 'Active',
        isActive: true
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
        isActive: true
    },
    {
        id: 'JE003',
        name: 'Priya Sharma',
        jeId: 'JE/2025/003',
        contact: '+91 98765 43212',
        email: 'priya.s@example.com',
        devicesAssigned: 18,
        linemenAssigned: 5,
        status: 'On Leave',
        isActive: true
    },
    {
        id: 'JE004',
        name: 'Deepak Verma',
        jeId: 'JE/2025/004',
        contact: '+91 98765 43213',
        email: 'deepak.v@example.com',
        devicesAssigned: 0,
        linemenAssigned: 0,
        status: 'Inactive',
        isActive: false
    }
];

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const jeService = {
    async getJEs() {
        await delay(800);
        return mockJEs;
    },

    async toggleJEStatus(jeId) {
        await delay(500);
        const je = mockJEs.find(je => je.id === jeId);
        if (je) {
            je.isActive = !je.isActive;
            je.status = je.isActive ? 'Active' : 'Inactive';
        }
        return je;
    },

    async resetPassword(jeId) {
        await delay(1000);
        // Simulated password reset
        return { success: true, message: 'Password reset email sent successfully' };
    }
};
