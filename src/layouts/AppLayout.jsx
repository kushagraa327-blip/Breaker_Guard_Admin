import { Outlet, useNavigate } from 'react-router-dom';
import { useAdmin } from '../contexts/AdminContext';
import { useAuth } from '../contexts/AuthContext';

export const AppLayout = () => {
    const { isLoading } = useAdmin();
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen w-full bg-gray-100">
            {/* Header with Logout */}
            <header className="bg-white shadow-sm border-b border-gray-200">
                <div className="flex justify-between items-center px-6 py-4">
                    <h1 className="text-xl font-semibold text-black">Breaker Admin</h1>
                    <div className="flex items-center space-x-4">
                        <span className="text-sm text-black">Welcome, {user?.username}</span>
                        <button
                            onClick={handleLogout}
                            className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-md transition-colors"
                        >
                            Log Out
                        </button>
                    </div>
                </div>
            </header>
            
            {/* Main Content */}
            <div className="flex flex-col flex-1">
                {isLoading && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
                    </div>
                )}
                
                {/* Page Content */}
                <main className="flex-1">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};
