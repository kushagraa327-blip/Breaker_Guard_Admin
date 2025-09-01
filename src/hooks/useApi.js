import { useState } from 'react';
import { api } from '../services/api';

export function useApi() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchData = async (endpoint) => {
        try {
            setLoading(true);
            setError(null);
            const response = await api.get(endpoint);
            return response.data;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
            return null;
        } finally {
            setLoading(false);
        }
    };

    return { loading, error, fetchData };
}
