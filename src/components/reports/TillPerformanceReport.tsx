import React, { useState, useEffect } from 'react';
import http from '../../api/http';
import { type TillPerformanceResponse, type Shop } from '../../types/api';
import '../../styles/GraphicalReport.css';

interface TillPerformanceReportProps {
    shops: Shop[];
}

const TillPerformanceReport: React.FC<TillPerformanceReportProps> = () => {
    const [data, setData] = useState<TillPerformanceResponse | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await http.get<TillPerformanceResponse>('/reports/tills/performance/');
            setData(response.data);
        } catch (error) {
            console.error("Error fetching till performance:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    if (loading && !data) return <div>Loading...</div>;

    return (
        <div className="report-container">
            <div className="report-header">
                <h2 className="report-title">Till Performance</h2>
                <button className="btn btn-primary" onClick={fetchData}>Refresh</button>
            </div>

            {data && (
                <div className="report-table-container">
                    <table className="table table-striped">
                        <thead>
                            <tr>
                                <th>Till Name</th>
                                <th>Shop</th>
                                <th>Tickets Served</th>
                                <th>Avg Wait (min)</th>
                                <th>Avg Rating</th>
                                <th>Last Updated</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.results.map((row, index) => (
                                <tr key={index}>
                                    <td>{row.name}</td>
                                    <td>{row.shop_name}</td>
                                    <td>{row.tickets_served}</td>
                                    <td>{row.avg_wait_time ?? 'N/A'}</td>
                                    <td>{row.avg_rating ?? 'N/A'}</td>
                                    <td>{row.last_updated ? new Date(row.last_updated).toLocaleString() : '-'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default TillPerformanceReport;
