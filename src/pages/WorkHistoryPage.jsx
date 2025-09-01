import React, { useState, useEffect } from 'react';
import { workHistoryService } from '../services/workHistoryService';

import { Card, StatusBadge, Input, Select, TabButton } from '../components/ui/components';

export const WorkHistoryPage = () => {
  const [activeTab, setActiveTab] = useState('device');
    
    const [workHistory, setWorkHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        device: '',
        je: '',
        startDate: '',
        endDate: '',
        status: ''
    });
    const [devices, setDevices] = useState([]);
    const [jes, setJEs] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [historyData, devicesData, jesData] = await Promise.all([
                workHistoryService.getWorkHistory(),
                workHistoryService.getUniqueDevices(),
                workHistoryService.getUniqueJEs()
            ]);
            setWorkHistory(historyData);
            setDevices(devicesData);
            setJEs(jesData);
        } catch (error) {
            console.error('Error fetching work history:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredHistory = workHistory.filter(record => {
        const matchesDevice = !filters.device || record.deviceId === filters.device;
        const matchesJE = !filters.je || record.je === filters.je;
        const matchesStartDate = !filters.startDate || record.date >= filters.startDate;
        const matchesEndDate = !filters.endDate || record.date <= filters.endDate;
        const matchesStatus = !filters.status || record.status === filters.status;
        return matchesDevice && matchesJE && matchesStartDate && matchesEndDate && matchesStatus;
    });

    const groupedByDevice = devices.map(deviceId => ({
        deviceId,
        records: filteredHistory.filter(record => record.deviceId === deviceId)
    }));

    const groupedByJE = jes.map(je => ({
        je,
        records: filteredHistory.filter(record => record.je === je)
    }));

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const statusColors = {
        'Completed': 'bg-green-100 text-green-800',
        'In Progress': 'bg-yellow-100 text-yellow-800',
        'Pending': 'bg-gray-100 text-gray-800'
    };

    const renderFilters = () => (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
            <select
                className="rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-black"
                value={filters.device}
                onChange={(e) => handleFilterChange('device', e.target.value)}
            >
                <option value="">All Devices</option>
                {devices.map(device => (
                    <option key={device} value={device}>{device}</option>
                ))}
            </select>

            <select
                className="rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-black"
                value={filters.je}
                onChange={(e) => handleFilterChange('je', e.target.value)}
            >
                <option value="">All JEs</option>
                {jes.map(je => (
                    <option key={je} value={je}>{je}</option>
                ))}
            </select>

            <input
                type="date"
                className="rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-black"
                value={filters.startDate}
                onChange={(e) => handleFilterChange('startDate', e.target.value)}
                placeholder="Start Date"
            />

            <input
                type="date"
                className="rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-black"
                value={filters.endDate}
                onChange={(e) => handleFilterChange('endDate', e.target.value)}
                placeholder="End Date"
            />

            <select
                className="rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-black"
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
            >
                <option value="">All Statuses</option>
                <option value="Completed">Completed</option>
                <option value="In Progress">In Progress</option>
                <option value="Pending">Pending</option>
            </select>
        </div>
    );

    const renderWorkHistoryTable = (records) => (
        <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
                <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">Device ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">Action</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">JE</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">Lineman</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">Remarks</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">Status</th>
                </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
                {records.map((record) => (
                    <tr key={record.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-black">{record.date}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-black">{record.deviceId}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-black">{record.action}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-black">{record.je}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-black">{record.lineman}</td>
                        <td className="px-6 py-4 text-sm text-black">{record.remarks}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColors[record.status]}`}>
                                {record.status}
                            </span>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );

    const renderByDevice = () => (
        <div className="space-y-8">
            {groupedByDevice.map(({ deviceId, records }) => records.length > 0 && (
                <div key={deviceId} className="bg-white shadow-md rounded-lg overflow-hidden">
                    <div className="bg-gray-50 px-6 py-3">
                        <h3 className="text-lg font-medium text-black">Device: {deviceId}</h3>
                    </div>
                    {renderWorkHistoryTable(records)}
                </div>
            ))}
        </div>
    );

    const renderByJE = () => (
        <div className="space-y-8">
            {groupedByJE.map(({ je, records }) => records.length > 0 && (
                <div key={je} className="bg-white shadow-md rounded-lg overflow-hidden">
                    <div className="bg-gray-50 px-6 py-3">
                        <h3 className="text-lg font-medium text-black">JE: {je}</h3>
                    </div>
                    {renderWorkHistoryTable(records)}
                </div>
            ))}
        </div>
    );

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen w-full p-6">
            <h1 className="text-2xl font-bold text-black mb-6">Work History</h1>

            {/* Tabs */}
            <div className="border-b border-gray-200 mb-6">
                <nav className="-mb-px flex space-x-8">
                    <button
                        className={`${
                            activeTab === 'device'
                                ? 'border-indigo-500 text-indigo-600'
                                : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                        } whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm`}
                        onClick={() => setActiveTab('device')}
                    >
                        By Device
                    </button>
                    <button
                        className={`${
                            activeTab === 'je'
                                ? 'border-indigo-500 text-indigo-600'
                                : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                        } whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm`}
                        onClick={() => setActiveTab('je')}
                    >
                        By JE
                    </button>
                </nav>
            </div>

            {renderFilters()}

            {activeTab === 'device' ? renderByDevice() : renderByJE()}
        </div>
    );
};
