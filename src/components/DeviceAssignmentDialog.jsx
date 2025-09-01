import React, { useState, useEffect } from 'react';
import { assignmentService } from '../services/assignmentService';

export const DeviceAssignmentDialog = ({ isOpen, onClose, device, je, onAssign }) => {
    const [loading, setLoading] = useState(false);
    const [linemen, setLinemen] = useState([]);
    const [selectedLineman, setSelectedLineman] = useState('');
    const [region, setRegion] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        if (isOpen && je) {
            fetchData();
        }
    }, [isOpen, je]);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [linemanData, regionData] = await Promise.all([
                assignmentService.getLinemanByJE(je.id),
                assignmentService.getJERegion(je.id)
            ]);
            setLinemen(linemanData);
            setRegion(regionData);
            setError('');
        } catch (err) {
            setError('Failed to load linemen data');
            console.error('Error fetching data:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleAssign = async () => {
        if (!selectedLineman) {
            setError('Please select a lineman');
            return;
        }

        try {
            setLoading(true);
            setError('');
            const result = await assignmentService.assignDeviceToLineman(device.id, selectedLineman);
            if (result.success) {
                setSuccess(result.message);
                setTimeout(() => {
                    onAssign && onAssign({
                        deviceId: device.id,
                        linemanId: selectedLineman,
                        jeId: je.id
                    });
                    onClose();
                }, 1500);
            }
        } catch (err) {
            setError('Failed to assign device');
            console.error('Error assigning device:', err);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
                <div className="mt-3">
                    <h3 className="text-lg font-medium leading-6 text-black mb-4">
                        Assign Device
                    </h3>

                    {/* Device Info */}
                    <div className="mb-4">
                        <p className="text-sm text-black">Device ID: {device?.id}</p>
                        <p className="text-sm text-black">Location: {device?.location}</p>
                        <p className="text-sm text-black">Region: {region}</p>
                    </div>

                    {/* JE Info */}
                    <div className="mb-4">
                        <p className="text-sm text-black">JE: {je?.name}</p>
                        <p className="text-sm text-black">JE ID: {je?.jeId}</p>
                    </div>

                    {/* Lineman Selection */}
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-black mb-2">
                            Select Lineman
                        </label>
                        <select
                            className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            value={selectedLineman}
                            onChange={(e) => setSelectedLineman(e.target.value)}
                            disabled={loading}
                        >
                            <option value="">Select a lineman...</option>
                            {linemen.map((lineman) => (
                                <option key={lineman.id} value={lineman.id}>
                                    {lineman.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="mb-4 text-sm text-red-600">
                            {error}
                        </div>
                    )}

                    {/* Success Message */}
                    {success && (
                        <div className="mb-4 text-sm text-green-600">
                            {success}
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="mt-5 flex justify-end space-x-3">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-black bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                            disabled={loading}
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleAssign}
                            disabled={loading || !selectedLineman}
                            className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                        >
                            {loading ? 'Assigning...' : 'Assign Device'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
