import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Modal } from '../Modal';

export const DeviceDetailsModal = () => {
    const navigate = useNavigate();
    const { deviceId } = useParams();

    return (
        <Modal 
            title={`Device Details ${deviceId}`} 
            onClose={() => navigate('/devices')}
        >
            <div className="space-y-4">
                <div>
                    <h3 className="text-lg font-medium leading-6 text-gray-900">Device Information</h3>
                    <div className="mt-2 grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-500">Device ID</label>
                            <p className="mt-1 text-sm text-gray-900">{deviceId}</p>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-500">Status</label>
                            <span className="mt-1 inline-flex rounded-full bg-green-100 px-2 text-xs font-semibold leading-5 text-green-800">
                                Active
                            </span>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-500">Last Updated</label>
                            <p className="mt-1 text-sm text-gray-900">2023-08-22 14:30</p>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-500">Battery</label>
                            <p className="mt-1 text-sm text-gray-900">85%</p>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="text-lg font-medium leading-6 text-gray-900">Current Assignment</h3>
                    <div className="mt-2">
                        <div>
                            <label className="block text-sm font-medium text-gray-500">Assigned To</label>
                            <p className="mt-1 text-sm text-gray-900">John Doe</p>
                        </div>
                        <div className="mt-2">
                            <label className="block text-sm font-medium text-gray-500">Assignment Period</label>
                            <p className="mt-1 text-sm text-gray-900">Aug 20, 2023 - Sep 20, 2023</p>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="text-lg font-medium leading-6 text-gray-900">Location History</h3>
                    <div className="mt-2 max-h-40 overflow-y-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                <tr>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">14:30</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">28.6139° N, 77.2090° E</td>
                                </tr>
                                <tr>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">13:15</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">28.6129° N, 77.2080° E</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="mt-5 sm:mt-6">
                    <button
                        type="button"
                        className="inline-flex w-full justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-indigo-700 sm:text-sm"
                        onClick={() => navigate('/devices')}
                    >
                        Close
                    </button>
                </div>
            </div>
        </Modal>
    );
};
