import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Modal } from '../Modal';

export const WorkDetailsModal = () => {
    const navigate = useNavigate();
    const { workId } = useParams();

    return (
        <Modal 
            title={`Work Details #${workId}`}
            onClose={() => navigate('/work-history')}
        >
            <div className="space-y-6">
                <div>
                    <h3 className="text-lg font-medium leading-6 text-gray-900">Work Information</h3>
                    <div className="mt-2 grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-500">Work ID</label>
                            <p className="mt-1 text-sm text-gray-900">#{workId}</p>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-500">Status</label>
                            <span className="mt-1 inline-flex rounded-full bg-green-100 px-2 text-xs font-semibold leading-5 text-green-800">
                                Completed
                            </span>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-500">Date</label>
                            <p className="mt-1 text-sm text-gray-900">Aug 22, 2023</p>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-500">Duration</label>
                            <p className="mt-1 text-sm text-gray-900">2h 30m</p>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="text-lg font-medium leading-6 text-gray-900">Assignment Details</h3>
                    <div className="mt-2">
                        <div>
                            <label className="block text-sm font-medium text-gray-500">Junior Engineer</label>
                            <p className="mt-1 text-sm text-gray-900">John Doe</p>
                        </div>
                        <div className="mt-2">
                            <label className="block text-sm font-medium text-gray-500">Device ID</label>
                            <p className="mt-1 text-sm text-gray-900">DEV-123</p>
                        </div>
                        <div className="mt-2">
                            <label className="block text-sm font-medium text-gray-500">Location</label>
                            <p className="mt-1 text-sm text-gray-900">28.6139° N, 77.2090° E</p>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="text-lg font-medium leading-6 text-gray-900">Work Details</h3>
                    <div className="mt-2">
                        <div>
                            <label className="block text-sm font-medium text-gray-500">Type</label>
                            <p className="mt-1 text-sm text-gray-900">Maintenance</p>
                        </div>
                        <div className="mt-2">
                            <label className="block text-sm font-medium text-gray-500">Description</label>
                            <p className="mt-1 text-sm text-gray-900">Regular maintenance check of electrical equipment and safety systems.</p>
                        </div>
                        <div className="mt-2">
                            <label className="block text-sm font-medium text-gray-500">Notes</label>
                            <p className="mt-1 text-sm text-gray-900">All systems functioning normally. Replaced worn out parts.</p>
                        </div>
                    </div>
                </div>

                <div className="mt-5 sm:mt-6">
                    <button
                        type="button"
                        className="inline-flex w-full justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-indigo-700 sm:text-sm"
                        onClick={() => navigate('/work-history')}
                    >
                        Close
                    </button>
                </div>
            </div>
        </Modal>
    );
};
