
import React, { useState, useEffect } from 'react';
import http from '../../api/http';
import { type AbandonmentReportResponse, type Shop } from '../../types/api';
import '../../styles/GraphicalReport.css'; // Reuse styles

interface AbandonmentReportProps {
    shops: Shop[];
}

const AbandonmentReport: React.FC<AbandonmentReportProps> = ({ shops }) => {
    const [data, setData] = useState<AbandonmentReportResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [selectedShop, setSelectedShop] = useState<number | ''>('');

    const fetchData = async () => {
        setLoading(true);
        try {
            const params: any = {};
            if (dateFrom) params.start = dateFrom;
            if (dateTo) params.end = dateTo;
            if (selectedShop) params.shop_id = selectedShop;

            const response = await http.get<AbandonmentReportResponse>('/reports/abandonment/', { params });
            setData(response.data);
        } catch (error) {
            console.error("Error fetching abandonment report:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [selectedShop]); // Fetch on shop change, date change requires manual refresh or effect

    const handleRefresh = () => {
        fetchData();
    };

    if (loading && !data) return <div>Loading...</div>;

    return (
        <div className="report-container">
            <div className="report-header">
                <h2 className="report-title">Abandonment Report</h2>
                <div className="report-filters">
                    <div className="filter-group">
                        <label>Date From</label>
                        <input
                            type="date"
                            className="form-control"
                            value={dateFrom}
                            onChange={(e) => setDateFrom(e.target.value)}
                        />
                    </div>
                    <div className="filter-group">
                        <label>Date To</label>
                        <input
                            type="date"
                            className="form-control"
                            value={dateTo}
                            onChange={(e) => setDateTo(e.target.value)}
                        />
                    </div>
                    <div className="filter-group">
                        <label>Shop</label>
                        <select
                            className="form-control"
                            value={selectedShop}
                            onChange={(e) => setSelectedShop(e.target.value ? Number(e.target.value) : '')}
                        >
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
                <>
                    <div className="summary-cards">
                        <div className="card">
                            <div className="card-body">
                                <h5>Total Abandoned</h5>
                                <h3>{data.summary.count}</h3>
                            </div>
                        </div>
                        <div className="card">
                            <div className="card-body">
                                <h5>Avg Wait (min)</h5>
                                <h3>{data.summary.avg_minutes}</h3>
                            </div>
                        </div>
                        <div className="card">
                            <div className="card-body">
                                <h5>NPS Impact</h5>
                                <h3>{data.summary.nps_percent !== null ? `${data.summary.nps_percent}% ` : 'N/A'}</h3>
                                <small>{data.summary.corr_hint}</small>
                            </div>
                        </div>
                    </div>

                    <div className="report-table-container">
                        <table className="table table-striped">
                            <thead>
                                <tr>
                                    <th>Ticket</th>
                                    <th>Customer</th>
                                    <th>Service</th>
                                    <th>Shop</th>
                                    <th>Channel</th>
                                    <th>Wait (min)</th>
                                    <th>Status</th>
                                    <th>NPS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.rows.map(row => (
                                    <tr key={row.id}>
                                        <td>{row.ticket_number}</td>
                                        <td>{row.customer}</td>
                                        <td>{row.service}</td>
                                        <td>{row.shop}</td>
                                        <td>{row.channel}</td>
                                        <td>{row.minutes_waited}</td>
                                        <td>
                                            <span className={`badge bg - ${row.status === 'noshow' ? 'warning' : 'danger'} `}>
                                                {row.status}
                                            </span>
                                        </td>
                                        <td>{row.nps_score !== null && row.nps_score !== undefined ? row.nps_score : '-'}</td>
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

export default AbandonmentReport;

