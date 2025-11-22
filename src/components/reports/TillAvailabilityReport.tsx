import React, { useState, useEffect } from 'react';
import http from '../../api/http';
import { type TillAvailabilityResponse, type Shop } from '../../types/api';
import '../../styles/GraphicalReport.css';

interface TillAvailabilityReportProps {
    shops: Shop[];
}

const TillAvailabilityReport: React.FC<TillAvailabilityReportProps> = ({ shops }) => {
    const [data, setData] = useState<TillAvailabilityResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [selectedShop, setSelectedShop] = useState('');

    const fetchData = async () => {
        setLoading(true);
        try {
            const params: any = {};
            if (selectedShop) params.shop_id = selectedShop;

            const response = await http.get<TillAvailabilityResponse>('/reports/tills/availability/', { params });
            setData(response.data);
        } catch (error) {
            console.error("Error fetching till availability:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [selectedShop]);

    const handleRefresh = () => {
        fetchData();
    };

    if (loading && !data) return <div>Loading...</div>;

    return (
        <div className="report-container">
            <div className="report-header">
                <h2 className="report-title">Real-Time Till Availability</h2>
                <div className="report-filters">
                    <div className="filter-group">
                        <label>Shop</label>
                        <select className="form-control" value={selectedShop} onChange={(e) => setSelectedShop(e.target.value)}>
                            <option value="">All Shops</option>
                            {shops.map(shop => (
                                <option key={shop.id} value={shop.id}>{shop.name}</option>
                            ))}
                        </select>
                    </div>
                    <button className="btn btn-primary" onClick={handleRefresh}>Refresh</button>
                </div>
            </div>

            {data && (
                <div className="report-table-container">
                    <table className="table table-striped">
                        <thead>
                            <tr>
                                <th>Shop</th>
                                <th>Till</th>
                                <th>Status</th>
                                <th>Agent</th>
                                <th>Open Tickets</th>
                                <th>Last Activity</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.results.map((row, index) => (
                                <tr key={index}>
                                    <td>{row.shop_name}</td>
                                    <td>{row.till_name}</td>
                                    <td>
                                        <span className={`badge ${row.badge_class}`}>
                                            {row.status_label}
                                        </span>
                                    </td>
                                    <td>{row.agent || '-'}</td>
                                    <td>{row.open_tickets}</td>
                                    <td>{row.last_activity ? new Date(row.last_activity).toLocaleString() : '-'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default TillAvailabilityReport;
