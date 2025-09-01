import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Modal } from '../Modal';

export const DeviceAssignmentModal = () => {
    const navigate = useNavigate();
    const { deviceId } = useParams();

    return (
        <Modal 
            title={`Assign Device ${deviceId}`} 
            onClose={() => navigate('/devices')}
        >
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Junior Engineer</label>
                    <select className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500">
                        <option value="">Select JE</option>
                        <option value="1">John Doe</option>
                        <option value="2">Jane Smith</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Assignment Duration</label>
                    <div className="grid grid-cols-2 gap-4 mt-1">
                        <div>
                            <label className="block text-xs text-gray-500">Start Date</label>
                            <input 
                                type="date" 
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />
                        </div>
                        <div>
                            <label className="block text-xs text-gray-500">End Date</label>
                            <input 
                                type="date" 
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />
                        </div>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Notes</label>
                    <textarea 
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        rows={3}
                        placeholder="Add any relevant notes..."
                    />
                </div>
                <div className="mt-5 sm:mt-6 sm:grid sm:grid-flow-row-dense sm:grid-cols-2 sm:gap-3">
                    <button
                        type="button"
                        className="inline-flex w-full justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-indigo-700 sm:col-start-2 sm:text-sm"
                    >
                        Assign Device
                    </button>
                    <button
                        type="button"
                        className="mt-3 inline-flex w-full justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-base font-medium text-gray-700 shadow-sm hover:bg-gray-50 sm:col-start-1 sm:mt-0 sm:text-sm"
                        onClick={() => navigate('/devices')}
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </Modal>
    );
};
