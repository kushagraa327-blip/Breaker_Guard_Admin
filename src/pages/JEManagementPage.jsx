import React, { useState, useEffect } from 'react';
import { jeService } from '../services/jeService';

export const JEManagementPage = () => {
    const [jes, setJEs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [selectedJE, setSelectedJE] = useState(null);
    const [notification, setNotification] = useState(null);

    useEffect(() => {
        fetchJEs();
    }, []);

    const fetchJEs = async () => {
        try {
            const data = await jeService.getJEs();
            setJEs(data);
        } catch (error) {
            console.error('Error fetching JEs:', error);
            showNotification('Error loading JE data', 'error');
        } finally {
            setLoading(false);
        }
    };

    const showNotification = (message, type = 'success') => {
        setNotification({ message, type });
        setTimeout(() => setNotification(null), 3000);
    };

    const handleToggleStatus = async (je) => {
        try {
            setLoading(true);
            await jeService.toggleJEStatus(je.id);
            fetchJEs();
            showNotification(`${je.name}'s account ${je.isActive ? 'deactivated' : 'activated'} successfully`);
        } catch (error) {
            console.error('Error toggling JE status:', error);
            showNotification('Error updating JE status', 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async (je) => {
        try {
            setLoading(true);
            await jeService.resetPassword(je.id);
            showNotification(`Password reset email sent to ${je.email}`);
        } catch (error) {
            console.error('Error resetting password:', error);
            showNotification('Error resetting password', 'error');
        } finally {
            setLoading(false);
        }
    };

    const filteredJEs = jes.filter(je => {
        const matchesSearch = je.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            je.jeId.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = !statusFilter || je.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const statusColors = {
        'Active': 'bg-green-100 text-green-800',
        'Inactive': 'bg-red-100 text-red-800',
        'On Leave': 'bg-yellow-100 text-yellow-800'
    };

    return (
        <div className="min-h-screen w-full p-6">
            <h1 className="text-2xl font-bold text-black mb-6">JE Management</h1>

            {/* Notification */}
            {notification && (
                <div className={`mb-4 p-4 rounded-md ${
                    notification.type === 'error' ? 'bg-red-50 text-red-800' : 'bg-green-50 text-green-800'
                }`}>
                    {notification.message}
                </div>
            )}

            {/* Filters */}
            <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <input
                        type="text"
                        placeholder="Search by name or JE ID..."
                        className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-black"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div>
                    <select
                        className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-black"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="">All Statuses</option>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                        <option value="On Leave">On Leave</option>
                    </select>
                </div>
            </div>

            {/* JEs Table */}
            <div className="bg-white shadow-md rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">
                                Name/Contact
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">
                                JE ID
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">
                                Assignments
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">
                                Status
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">
                                Account Status
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {filteredJEs.map((je) => (
                            <tr key={je.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4">
                                    <div className="text-sm font-medium text-black">{je.name}</div>
                                    <div className="text-sm text-black">{je.contact}</div>
                                    <div className="text-sm text-black">{je.email}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-black">
                                    {je.jeId}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="text-sm text-black">{je.devicesAssigned} Devices</div>
                                    <div className="text-sm text-black">{je.linemenAssigned} Linemen</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColors[je.status]}`}>
                                        {je.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            className="sr-only peer"
                                            checked={je.isActive}
                                            onChange={() => handleToggleStatus(je)}
                                        />
                                        <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                    </label>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-black">
                                    <div className="space-x-3">
                                        <button
                                            onClick={() => handleResetPassword(je)}
                                            className="text-indigo-600 hover:text-indigo-900"
                                        >
                                            Reset Password
                                        </button>
                                        <button
                                            onClick={() => alert(`View details for JE ${je.name}`)}
                                            className="text-indigo-600 hover:text-indigo-900"
                                        >
                                            View Details
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
