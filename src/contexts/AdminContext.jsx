import { createContext, useContext, useState } from 'react';

const AdminContext = createContext(null);

export const AdminProvider = ({ children }) => {
    // Sidebar state
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    
    // Notifications state
    const [notifications, setNotifications] = useState([]);
    
    // Theme preference (light/dark)
    const [theme, setTheme] = useState('light');
    
    // Global loading state
    const [isLoading, setIsLoading] = useState(false);

    const toggleSidebar = () => setIsSidebarOpen(prev => !prev);

    const addNotification = (notification) => {
        setNotifications(prev => [
            {
                id: Date.now(),
                timestamp: new Date(),
                read: false,
                ...notification
            },
            ...prev
        ]);
    };

    const markNotificationAsRead = (notificationId) => {
        setNotifications(prev =>
            prev.map(notif =>
                notif.id === notificationId
                    ? { ...notif, read: true }
                    : notif
            )
        );
    };

    const clearNotifications = () => {
        setNotifications([]);
    };

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    const value = {
        // Sidebar
        isSidebarOpen,
        toggleSidebar,
        
        // Notifications
        notifications,
        addNotification,
        markNotificationAsRead,
        clearNotifications,
        
        // Theme
        theme,
        toggleTheme,
        
        // Loading State
        isLoading,
        setIsLoading
    };

    return (
        <AdminContext.Provider value={value}>
            {children}
        </AdminContext.Provider>
    );
};

export const useAdmin = () => {
    const context = useContext(AdminContext);
    if (!context) {
        throw new Error('useAdmin must be used within an AdminProvider');
    }
    return context;
};
