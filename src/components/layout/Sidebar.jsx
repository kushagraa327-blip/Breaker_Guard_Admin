import { Link } from 'react-router-dom';

const Sidebar = () => {
    return (
        <aside className="w-64 h-screen bg-gray-800 text-white">
            <nav className="mt-5">
                <Link to="/dashboard" className="block px-4 py-2 hover:bg-gray-700">
                    Dashboard
                </Link>
                <Link to="/users" className="block px-4 py-2 hover:bg-gray-700">
                    Users
                </Link>
                <Link to="/settings" className="block px-4 py-2 hover:bg-gray-700">
                    Settings
                </Link>
            </nav>
        </aside>
    );
};

export default Sidebar;
