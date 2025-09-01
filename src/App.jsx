import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import { AppProviders } from './contexts/AppProviders';
import { AppLayout } from './layouts/AppLayout';
import {
  DashboardReportModal,
  DeviceAssignmentModal,
  DeviceDetailsModal,
  AddJEModal,
  EditJEModal,
  WorkDetailsModal
} from './components/modals';

// Import pages directly to avoid lazy loading issues for now
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { DevicesPage } from './pages/DevicesPage';
import { JEManagementPage } from './pages/JEManagementPage';
import { WorkHistoryPage } from './pages/WorkHistoryPage';

// Loading fallback component
const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
  </div>
);

const PrivateRoute = ({ children }) => {
  const { user, isLoading } = useAuth();
  
  if (isLoading) {
    return <LoadingFallback />;
  }
  
  return user ? <>{children}</> : <Navigate to="/login" />;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      
      <Route element={<PrivateRoute><AppLayout /></PrivateRoute>}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/dashboard/create-report" element={<DashboardReportModal />} />
        
        <Route path="/devices" element={<DevicesPage />} />
        <Route path="/devices/assign/:deviceId" element={<DeviceAssignmentModal />} />
        <Route path="/devices/details/:deviceId" element={<DeviceDetailsModal />} />
        
        <Route path="/je-management" element={<JEManagementPage />} />
        <Route path="/je-management/add" element={<AddJEModal />} />
        <Route path="/je-management/edit/:jeId" element={<EditJEModal />} />
        
        <Route path="/work-history" element={<WorkHistoryPage />} />
        <Route path="/work-history/details/:workId" element={<WorkDetailsModal />} />
        
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
      </Route>
      
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <AppProviders>
        <Suspense fallback={<LoadingFallback />}>
          <AppRoutes />
        </Suspense>
      </AppProviders>
    </BrowserRouter>
  );
}
