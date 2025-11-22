import React, { useState, useEffect } from 'react';
import http from '../../api/http';
import { type PredictiveUtilizationResponse, type Shop } from '../../types/api';
import '../../styles/GraphicalReport.css';

interface PredictiveUtilizationReportProps {
    shops: Shop[];
}

const PredictiveUtilizationReport: React.FC<PredictiveUtilizationReportProps> = () => {
    const [data, setData] = useState<PredictiveUtilizationResponse | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await http.get<PredictiveUtilizationResponse>('/reports/predictive/utilization/');
            setData(response.data);
        } catch (error) {
            console.error("Error fetching predictive utilization:", error);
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
                <h2 className="report-title">Predictive Utilization Dashboard</h2>
                <button className="btn btn-primary" onClick={fetchData}>Refresh</button>
            </div>

            {data && (
                <div className="report-table-container">
                    <table className="table table-striped">
                        <thead>
                            <tr>
                                <th>Shop</th>
                                <th>Avg Predicted</th>
                                <th>Avg Actual</th>
                                <th>Avg Error (%)</th>
                                <th>Variance</th>
                                <th>Volume Diff</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.results.map((row, index) => (
                                <tr key={index}>
                                    <td>{row.shop_name}</td>
                                    <td>{row.avg_predicted?.toFixed(1) ?? '-'}</td>
                                    <td>{row.avg_actual?.toFixed(1) ?? '-'}</td>
                                    <td>{row.avg_error?.toFixed(1) ?? '-'}</td>
                                    <td className={row.variance > 0 ? 'text-success' : 'text-danger'}>
                                        {row.variance?.toFixed(1) ?? '-'}
                                    </td>
                                    <td className={row.volume_diff > 0 ? 'text-success' : 'text-danger'}>
                                        {row.volume_diff?.toFixed(0) ?? '-'}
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

export default PredictiveUtilizationReport;
