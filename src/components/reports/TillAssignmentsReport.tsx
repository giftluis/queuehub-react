
import React, { useState, useEffect } from 'react';
import http from '../../api/http';
import { type TillAssignmentsResponse, type Shop } from '../../types/api';
import '../../styles/GraphicalReport.css';

interface TillAssignmentsReportProps {
    shops: Shop[];
}

const TillAssignmentsReport: React.FC<TillAssignmentsReportProps> = () => {
    const [data, setData] = useState<TillAssignmentsResponse | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await http.get<TillAssignmentsResponse>('/reports/tills/assignments/');
            setData(response.data);
        } catch (error) {
            console.error("Error fetching till assignments:", error);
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
                <h2 className="report-title">Till Assignments</h2>
                <button className="btn btn-primary" onClick={fetchData}>Refresh</button>
            </div>

            {data && (
                <div className="report-table-container">
                    <table className="table table-striped">
                        <thead>
                            <tr>
                                <th>Shop</th>
                                <th>Till</th>
                                <th>User</th>
                                <th>Role</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.results.map((row, index) => (
                                <tr key={index}>
                                    <td>{row.shop}</td>
                                    <td>{row.till}</td>
                                    <td>{row.user || '-'}</td>
                                    <td>{row.role || '-'}</td>
                                    <td>
                                        <span className={`badge bg - ${row.status === 'Assigned' ? 'success' : 'secondary'} `}>
                                            {row.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default TillAssignmentsReport;
