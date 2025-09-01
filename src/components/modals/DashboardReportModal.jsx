import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Modal } from '../Modal';

// Dashboard Report Modal
export const DashboardReportModal = () => {
    const navigate = useNavigate();
    return (
        <Modal 
            title="Create Report" 
            onClose={() => navigate('/dashboard')}
        >
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Report Type</label>
                    <select className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500">
                        <option>Daily Summary</option>
                        <option>Weekly Performance</option>
                        <option>Monthly Analytics</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Date Range</label>
                    <input 
                        type="date" 
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Include Sections</label>
                    <div className="mt-2 space-y-2">
                        <div className="flex items-center">
                            <input type="checkbox" className="rounded border-gray-300 text-indigo-600" />
                            <span className="ml-2">Device Status</span>
                        </div>
                        <div className="flex items-center">
                            <input type="checkbox" className="rounded border-gray-300 text-indigo-600" />
                            <span className="ml-2">JE Performance</span>
                        </div>
                        <div className="flex items-center">
                            <input type="checkbox" className="rounded border-gray-300 text-indigo-600" />
                            <span className="ml-2">Work History</span>
                        </div>
                    </div>
                </div>
                <div className="mt-5 sm:mt-6 sm:grid sm:grid-flow-row-dense sm:grid-cols-2 sm:gap-3">
                    <button
                        type="button"
                        className="inline-flex w-full justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-indigo-700 sm:col-start-2 sm:text-sm"
                    >
                        Generate Report
                    </button>
                    <button
                        type="button"
                        className="mt-3 inline-flex w-full justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-base font-medium text-gray-700 shadow-sm hover:bg-gray-50 sm:col-start-1 sm:mt-0 sm:text-sm"
                        onClick={() => navigate('/dashboard')}
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </Modal>
    );
};
