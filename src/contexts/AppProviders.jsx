import { AuthProvider } from './AuthContext';
import { AdminProvider } from './AdminContext';

export const AppProviders = ({ children }) => {
    return (
        <AuthProvider>
            <AdminProvider>
                {children}
            </AdminProvider>
        </AuthProvider>
    );
};
