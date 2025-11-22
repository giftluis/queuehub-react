import { useState, useEffect } from 'react';

import http from '../api/http';
import type { QueueTicket } from '../types/api';
import '../styles/Dashboard.css';

const Dashboard = () => {
    const [queueItems, setQueueItems] = useState<QueueTicket[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            // Fetch tickets with status 'waiting', 'serving', 'on_hold'
            // Assuming backend supports filtering or returns all active
            const response = await http.get<QueueTicket[]>('/tickets/');
            // Filter client-side if needed, but ideally backend handles it
            // For now, let's assume the endpoint returns a list
            // Note: DRF ViewSet usually returns { results: [], ... } if paginated
            // We need to handle that. Let's assume standard DRF pagination or list.
            const data = Array.isArray(response.data) ? response.data : (response.data as any).results;
            setQueueItems(data || []);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (id: number, newStatus: string) => {
        try {
            await http.patch(`/tickets/${id}/`, { status: newStatus });
            fetchDashboardData();
        } catch (error) {
            console.error('Error updating status:', error);
        }
    };

    // Calculate metrics from the fetched items (client-side for now)
    const waitingCount = queueItems.filter(i => i.status === 'waiting').length;
    const servingCount = queueItems.filter(i => i.status === 'serving').length;
    // Average wait time logic would need historical data or 'served_at' - 'created_at'
    // For now, let's just show counts.

    if (loading) {
        return <div className="loading-spinner">Loading...</div>;
    }

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h2 className="page-title">Queue Overview</h2>
                <button className="primary-button" onClick={() => fetchDashboardData()}>
                    Refresh
                </button>
            </header>

            <div className="metrics-grid">
                <div className="metric-card">
                    <h3>Waiting</h3>
                    <p className="metric-value">{waitingCount}</p>
                </div>
                <div className="metric-card">
                    <h3>Serving</h3>
                    <p className="metric-value">{servingCount}</p>
                </div>
            </div>

            <div className="queue-list-container">
                <h3 className="section-title">Active Queue</h3>
                <div className="queue-list">
                    {queueItems.length === 0 ? (
                        <p className="empty-state">No active tickets found.</p>
                    ) : (
                        queueItems.map((item) => (
                            <div key={item.id} className={`queue-item ${item.status}`}>
                                <div className="queue-item-info">
                                    <span className="customer-name">{item.ticket_number}</span>
                                    <span className="service-type">{item.service?.name || 'Unknown Service'}</span>
                                    <span className="wait-time">Priority: {item.priority}</span>
                                </div>
                                <div className="queue-item-actions">
                                    {item.status === 'waiting' && (
                                        <button
                                            className="action-button start"
                                            onClick={() => handleStatusChange(item.id, 'serving')}
                                        >
                                            Call
                                        </button>
                                    )}
                                    {item.status === 'serving' && (
                                        <button
                                            className="action-button complete"
                                            onClick={() => handleStatusChange(item.id, 'completed')}
                                        >
                                            Complete
                                        </button>
                                    )}
                                    <span className={`status-badge ${item.status}`}>
                                        {item.status.replace('_', ' ')}
                                    </span>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
