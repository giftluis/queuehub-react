import React, { useState, useEffect } from 'react';
import http from '../../api/http';
import { type AgentUtilisationResponse, type Shop } from '../../types/api';
import '../../styles/GraphicalReport.css';

interface AgentUtilisationReportProps {
    shops: Shop[];
}

const AgentUtilisationReport: React.FC<AgentUtilisationReportProps> = () => {
    const [data, setData] = useState<AgentUtilisationResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');

    const fetchData = async () => {
        setLoading(true);
        try {
            const params: any = {};
            if (dateFrom) params.date_from = dateFrom;
            if (dateTo) params.date_to = dateTo;

            const response = await http.get<AgentUtilisationResponse>('/reports/agents/utilisation/', { params });
            setData(response.data);
        } catch (error) {
            console.error("Error fetching agent utilisation:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleRefresh = () => {
        fetchData();
    };

    if (loading && !data) return <div>Loading...</div>;

    return (
        <div className="report-container">
            <div className="report-header">
                <h2 className="report-title">Agent Utilisation</h2>
                <div className="report-filters">
                    <div className="filter-group">
                        <label>Date From</label>
                        <input type="date" className="form-control" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
                    </div>
                    <div className="filter-group">
                        <label>Date To</label>
                        <input type="date" className="form-control" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
                    </div>
                    <button className="btn btn-primary" onClick={handleRefresh}>Refresh</button>
                </div>
            </div>

            {data && (
                <>
                    <div className="summary-cards">
                        <div className="card">
                            <div className="card-body">
                                <h5>Overall Utilisation</h5>
                                <h3>{data.summary.overall_utilisation}%</h3>
                            </div>
                        </div>
                        <div className="card">
                            <div className="card-body">
                                <h5>Total Tickets</h5>
                                <h3>{data.summary.total_tickets}</h3>
                            </div>
                        </div>
                        <div className="card">
                            <div className="card-body">
                                <h5>Total Assignments</h5>
                                <h3>{data.summary.total_assignments}</h3>
                            </div>
                        </div>
                    </div>

                    <div className="report-table-container">
                        <table className="table table-striped">
                            <thead>
                                <tr>
                                    <th>Shop</th>
                                    <th>Till</th>
                                    <th>Agent</th>
                                    <th>Tickets</th>
                                    <th>Utilisation (%)</th>
                                    <th>Busy (min)</th>
                                    <th>Avg Handle</th>
                                    <th>Avg Wait</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.results.map((row, index) => (
                                    <tr key={index}>
                                        <td>{row.shop_name}</td>
                                        <td>{row.till_name}</td>
                                        <td>{row.agent_username}</td>
                                        <td>{row.tickets}</td>
                                        <td>{row.utilisation_pct}%</td>
                                        <td>{row.busy_minutes}</td>
                                        <td>{row.avg_handle}</td>
                                        <td>{row.avg_wait}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </div>
    );
};

export default AgentUtilisationReport;
