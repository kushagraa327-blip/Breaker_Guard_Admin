import { useNavigate } from 'react-router-dom';
import { Modal } from './Modal';

// Dashboard Report Modal
export const DashboardReportModal = () => {
    const navigate = useNavigate();
    return (
        <Modal 
            title="Create Report" 
            onClose={() => navigate('/dashboard')}
        >
            {/* Report creation form */}
        </Modal>
    );
};

// Device Assignment Modal
export const DeviceAssignmentModal = () => {
    const navigate = useNavigate();
    const { deviceId } = useParams();
    return (
        <Modal 
            title={`Assign Device ${deviceId}`} 
            onClose={() => navigate('/devices')}
        >
            {/* Device assignment form */}
        </Modal>
    );
};

// Device Details Modal
export const DeviceDetailsModal = () => {
    const navigate = useNavigate();
    const { deviceId } = useParams();
    return (
        <Modal 
            title={`Device Details ${deviceId}`} 
            onClose={() => navigate('/devices')}
        >
            {/* Device details content */}
        </Modal>
    );
};

// Add JE Modal
export const AddJEModal = () => {
    const navigate = useNavigate();
    return (
        <Modal 
            title="Add Junior Engineer" 
            onClose={() => navigate('/je-management')}
        >
            {/* Add JE form */}
        </Modal>
    );
};

// Edit JE Modal
export const EditJEModal = () => {
    const navigate = useNavigate();
    const { jeId } = useParams();
    return (
        <Modal 
            title={`Edit Junior Engineer ${jeId}`} 
            onClose={() => navigate('/je-management')}
        >
            {/* Edit JE form */}
        </Modal>
    );
};

// Work Details Modal
export const WorkDetailsModal = () => {
    const navigate = useNavigate();
    const { workId } = useParams();
    return (
        <Modal 
            title={`Work Details ${workId}`} 
            onClose={() => navigate('/work-history')}
        >
            {/* Work details content */}
        </Modal>
    );
};
