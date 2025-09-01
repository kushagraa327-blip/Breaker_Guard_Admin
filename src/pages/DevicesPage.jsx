import React, { useState, useEffect } from 'react';
import { deviceService } from '../services/deviceService';
import { DeviceAssignmentDialog } from '../components/DeviceAssignmentDialog';
import { jeService } from '../services/jeService';

export const DevicesPage = () => {
    const [devices, setDevices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedDevice, setSelectedDevice] = useState(null);
    const [selectedJE, setSelectedJE] = useState(null);
    const [showAssignmentDialog, setShowAssignmentDialog] = useState(false);
    const [filters, setFilters] = useState({
        location: '',
        je: '',
        status: ''
    });
    const [uniqueJEs, setUniqueJEs] = useState([]);
    const [uniqueLocations, setUniqueLocations] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [devicesData, jes, locations] = await Promise.all([
                    deviceService.getDevices(),
                    deviceService.getUniqueJEs(),
                    deviceService.getUniqueLocations()
                ]);
                setDevices(devicesData);
                setUniqueJEs(jes);
                setUniqueLocations(locations);
            } catch (error) {
                console.error('Error fetching devices:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleBypassToggle = async (deviceId, currentBypass) => {
        try {
            await deviceService.toggleBypass(deviceId, !currentBypass);
            setDevices(devices.map(device => 
                device.id === deviceId 
                    ? { ...device, bypass: !currentBypass }
                    : device
            ));
        } catch (error) {
            console.error('Error toggling bypass:', error);
        }
    };

    const filteredDevices = devices.filter(device => {
        return (!filters.location || device.location === filters.location) &&
               (!filters.je || device.je === filters.je) &&
               (!filters.status || device.status === filters.status);
    });

    const statusColors = {
        'Online': 'bg-green-100 text-green-800',
        'Offline': 'bg-red-100 text-red-800',
        'Maintenance': 'bg-yellow-100 text-yellow-800'
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen w-full p-6">
            <h1 className="text-2xl font-bold text-black mb-6">Device Management</h1>

            {/* Map Placeholder */}
            <div className="w-full h-64 bg-gray-100 rounded-lg mb-6 flex items-center justify-center">
                <p className="text-black">Map View - Device Locations</p>
                {/* Replace with actual Google Maps integration */}
            </div>

            {/* Filters */}
            <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <select
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-black"
                    value={filters.location}
                    onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                >
                    <option value="">All Locations</option>
                    {uniqueLocations.map(location => (
                        <option key={location} value={location}>{location}</option>
                    ))}
                </select>

                <select
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-black"
                    value={filters.je}
                    onChange={(e) => setFilters({ ...filters, je: e.target.value })}
                >
                    <option value="">All JEs</option>
                    {uniqueJEs.map(je => (
                        <option key={je} value={je}>{je}</option>
                    ))}
                </select>

                <select
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-black"
                    value={filters.status}
                    onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                >
                    <option value="">All Statuses</option>
                    <option value="Online">Online</option>
                    <option value="Offline">Offline</option>
                    <option value="Maintenance">Maintenance</option>
                </select>
            </div>

            {/* Devices Table */}
            <div className="bg-white shadow-md rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">
                                Device ID
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">
                                Location
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">
                                JE
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">
                                Lineman
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">
                                Status
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">
                                Bypass
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {filteredDevices.map((device) => (
                            <tr key={device.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-black">
                                    {device.id}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-black">
                                    {device.location}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-black">
                                    {device.je}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-black">
                                    {device.lineman}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColors[device.status]}`}>
                                        {device.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            className="sr-only peer"
                                            checked={device.bypass}
                                            onChange={() => handleBypassToggle(device.id, device.bypass)}
                                        />
                                        <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                    </label>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-black">
                                    <div className="space-x-4">
                                        <button
                                            onClick={() => alert(`View details for device ${device.id}`)}
                                            className="text-indigo-600 hover:text-indigo-900"
                                        >
                                            View Details
                                        </button>
                                        <button
                                            onClick={() => {
                                                setSelectedDevice(device);
                                                setSelectedJE({ id: device.je, name: device.je, jeId: `JE${device.je.split(' ')[1]}` });
                                                setShowAssignmentDialog(true);
                                            }}
                                            className="text-green-600 hover:text-green-900"
                                        >
                                            Assign
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Device Assignment Dialog */}
            <DeviceAssignmentDialog
                isOpen={showAssignmentDialog}
                onClose={() => setShowAssignmentDialog(false)}
                device={selectedDevice}
                je={selectedJE}
                onAssign={(assignment) => {
                    // Update the devices list with new assignment
                    const updatedDevices = devices.map(device =>
                        device.id === assignment.deviceId
                            ? { ...device, lineman: assignment.linemanId }
                            : device
                    );
                    setDevices(updatedDevices);
                }}
            />
        </div>
    );
};
