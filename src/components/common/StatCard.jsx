import React from 'react';

export const StatCard = ({ title, value, icon, color = 'blue' }) => {
    const colorClasses = {
        blue: 'bg-blue-500',
        green: 'bg-green-500',
        yellow: 'bg-yellow-500',
        purple: 'bg-purple-500',
        red: 'bg-red-500'
    };

    return (
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-black text-sm font-medium mb-1">{title}</p>
                    <h3 className="text-2xl font-bold text-black">{value}</h3>
                </div>
                <div className={`${colorClasses[color]} p-3 rounded-full`}>
                    {icon}
                </div>
            </div>
        </div>
    );
};
