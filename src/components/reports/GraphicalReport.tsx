import { useState, useEffect } from 'react';
import http from '../../api/http';
import type { GraphicalReportResponse, Shop } from '../../types/api';
import '../../styles/GraphicalReport.css';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    LineChart,
    Line
} from 'recharts';
import { Link } from 'react-router-dom';

export const GraphicalReport = () => {
    const [data, setData] = useState<GraphicalReportResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [shops, setShops] = useState<Shop[]>([]);

    // Filters
    const [dateFrom, setDateFrom] = useState<string>('');
    const [dateTo, setDateTo] = useState<string>('');
    const [selectedShop, setSelectedShop] = useState<string>('');
    const [chartType, setChartType] = useState<'bar' | 'line'>('bar');

    useEffect(() => {
        // Initialize dates (last 30 days)
        const end = new Date();
        const start = new Date();
        start.setDate(end.getDate() - 30);
        setDateTo(end.toISOString().split('T')[0]);
        setDateFrom(start.toISOString().split('T')[0]);

        // Fetch shops for filter
        fetchShops();
    }, []);

    useEffect(() => {
        if (dateFrom && dateTo) {
            fetchData();
        }
    }, [dateFrom, dateTo, selectedShop]);

    const fetchShops = async () => {
        try {
            // Assuming there's an endpoint to get shops, or we can use the one from dashboard
            // For now, let's try to get it from the dashboard endpoint or a dedicated one
            // If no dedicated endpoint, we might need to rely on what's available.
            // Let's assume /shops/ is available or we can extract from dashboard data.
            // For this implementation, I'll fetch from dashboard overview to get shops list if needed,
            // or just rely on the fact that the backend filters for us.
            // Actually, let's try a direct call if exists, otherwise we might need to add it.
            // Based on previous file listing, there is no specific shops list endpoint visible in reports/api/urls
            // But we can try to fetch from /reports/dashboard/ which returns 'shops' list.
            const res = await http.get('/reports/dashboard/');
            setShops(res.data.shops);
        } catch (err) {
            console.error('Failed to fetch shops', err);
        }
    };

    const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
            const params = new URLSearchParams({
                date_from: dateFrom,
                date_to: dateTo,
                ...(selectedShop && { shop_id: selectedShop })
            });
            const res = await http.get<GraphicalReportResponse>(`/reports/graphical/?${params}`);
            setData(res.data);
        } catch (err) {
            console.error('Failed to fetch report data:', err);
            setError('Failed to load report data.');
        } finally {
            setLoading(false);
        }
    };

    const handleQuickRange = (range: 'today' | 'yesterday' | 'week' | 'month' | 'last_week' | 'last_month') => {
        const today = new Date();
        let start = new Date();
        let end = new Date();

        switch (range) {
            case 'today':
                start = today;
                end = today;
                break;
            case 'yesterday':
                start.setDate(today.getDate() - 1);
                end = new Date(start);
                break;
            case 'week':
                const day = today.getDay();
                const diff = today.getDate() - day + (day === 0 ? -6 : 1); // adjust when day is sunday
                start.setDate(diff);
                end = today;
                break;
            case 'month':
                start = new Date(today.getFullYear(), today.getMonth(), 1);
                end = today;
                break;
            case 'last_week':
                const prevWeekStart = today.getDate() - today.getDay() + (today.getDay() === 0 ? -6 : 1) - 7;
                start.setDate(prevWeekStart);
                end.setDate(prevWeekStart + 6);
                break;
            case 'last_month':
                start = new Date(today.getFullYear(), today.getMonth() - 1, 1);
                end = new Date(today.getFullYear(), today.getMonth(), 0);
                break;
        }

        setDateFrom(start.toISOString().split('T')[0]);
        setDateTo(end.toISOString().split('T')[0]);
    };

    const resetFilters = () => {
        const end = new Date();
        const start = new Date();
        start.setDate(end.getDate() - 30);
        setDateTo(end.toISOString().split('T')[0]);
        setDateFrom(start.toISOString().split('T')[0]);
        setSelectedShop('');
    };

    if (!data && loading) return <div className="p-5 text-center text-white">Loading...</div>;
    if (error) return <div className="p-5 text-center text-red-500">{error}</div>;
    if (!data) return null;

    const { summary, chart, meta } = data;

    // Transform chart data for Recharts
    const rechartsData = chart.labels.map((label, idx) => {
        const point: any = { name: label };
        chart.datasets.forEach(ds => {
            point[ds.label] = ds.data[idx];
        });
        return point;
    });

    return (
        <div className="graphical-report-container">
            <div className="report-header">
                <div className="d-flex justify-content-between align-items-start flex-wrap gap-3" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                        <h1 className="report-title">
                            <i className="bi bi-bar-chart-fill me-2"></i>
                            QueueHub Graphical Reports
                        </h1>
                        <p className="report-subtitle">
                            Interactive analytics and visualization of queue performance metrics
                            {meta.shop_name !== "All Shops" && (
                                <span> • Currently viewing: <strong>{meta.shop_name}</strong></span>
                            )}
                        </p>
                    </div>
                    <div className="d-flex gap-2 flex-wrap">
                        <Link to="/reports/dashboard" className="btn-outline-primary" style={{ textDecoration: 'none' }}>
                            <i className="bi bi-arrow-left"></i> Back to Dashboard
                        </Link>
                    </div>
                </div>
            </div>

            <div className="summary-cards">
                <div className="summary-card">
                    <div className="summary-value">{summary.total_tickets}</div>
                    <div className="summary-label">Total Tickets</div>
                </div>
                <div className="summary-card">
                    <div className="summary-value">{summary.avg_wait_minutes || 'N/A'}</div>
                    <div className="summary-label">Avg Wait Time</div>
                </div>
                <div className="summary-card">
                    <div className="summary-value">{summary.completion_rate}%</div>
                    <div className="summary-label">Completion Rate</div>
                </div>
                <div className="summary-card">
                    <div className="summary-value" title={`${summary.peak_unit_value} (${summary.peak_unit_count} tickets)`}>
                        {summary.peak_unit_value || 'N/A'}
                    </div>
                    <div className="summary-label">Peak Time</div>
                </div>
            </div>

            <div className="filter-card">
                <div className="filter-form">
                    <div className="form-group">
                        <label className="form-label">
                            <i className="bi bi-calendar-event me-1"></i> From Date
                        </label>
                        <input
                            type="date"
                            className="form-control"
                            value={dateFrom}
                            max={dateTo}
                            onChange={(e) => setDateFrom(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">
                            <i className="bi bi-calendar-event me-1"></i> To Date
                        </label>
                        <input
                            type="date"
                            className="form-control"
                            value={dateTo}
                            min={dateFrom}
                            max={new Date().toISOString().split('T')[0]}
                            onChange={(e) => setDateTo(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">
                            <i className="bi bi-shop me-1"></i> Shop Filter
                        </label>
                        <select
                            className="form-select"
                            value={selectedShop}
                            onChange={(e) => setSelectedShop(e.target.value)}
                        >
                            <option value="">All Shops</option>
                            {shops.map(shop => (
                                <option key={shop.id} value={shop.id}>{shop.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <button className="btn-primary w-100" style={{ width: '100%' }} onClick={fetchData}>
                            <i className="bi bi-funnel"></i> Apply Filters
                        </button>
                    </div>

                    <div className="form-group">
                        <button className="btn-outline-secondary w-100" style={{ width: '100%' }} onClick={resetFilters}>
                            <i className="bi bi-arrow-counterclockwise"></i> Reset
                        </button>
                    </div>
                </div>
            </div>

            <div className="chart-container">
                <div className="chart-header">
                    <h3 className="chart-title">
                        <i className="bi bi-graph-up me-2"></i>
                        Ticket Volume Analysis
                    </h3>
                    <div className="chart-actions">
                        <button className="chart-action-btn" onClick={() => setChartType(prev => prev === 'bar' ? 'line' : 'bar')}>
                            <i className="bi bi-arrow-left-right"></i> Toggle View
                        </button>
                        <button className="chart-action-btn" onClick={fetchData}>
                            <i className="bi bi-arrow-clockwise"></i> Refresh
                        </button>
                    </div>
                </div>

                <div className="chart-wrapper">
                    {loading && (
                        <div className="loading-overlay" style={{
                            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                            background: 'rgba(255,255,255,0.8)', display: 'flex',
                            alignItems: 'center', justifyContent: 'center', zIndex: 10
                        }}>
                            <div className="spinner-border text-primary" role="status">
                                <span className="visually-hidden">Loading...</span>
                            </div>
                        </div>
                    )}
                    <ResponsiveContainer width="100%" height="100%">
                        {chartType === 'bar' ? (
                            <BarChart data={rechartsData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                                <XAxis dataKey="name" stroke="#888" />
                                <YAxis stroke="#888" />
                                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#fff' }} />
                                <Legend />
                                {chart.datasets.map((ds, _) => (
                                    <Bar key={ds.label} dataKey={ds.label} fill={ds.backgroundColor} stackId="a" />
                                ))}
                            </BarChart>
                        ) : (
                            <LineChart data={rechartsData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                                <XAxis dataKey="name" stroke="#888" />
                                <YAxis stroke="#888" />
                                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#fff' }} />
                                <Legend />
                                {chart.datasets.map((ds, _) => (
                                    <Line key={ds.label} type="monotone" dataKey={ds.label} stroke={ds.backgroundColor} strokeWidth={2} />
                                ))}
                            </LineChart>
                        )}
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="filter-card">
                <h6 className="mb-3" style={{ color: 'var(--color-text)', fontWeight: 600 }}>
                    <i className="bi bi-lightning-charge me-2"></i> Quick Date Ranges
                </h6>
                <div className="d-flex gap-2 flex-wrap" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <button className="btn-outline-primary btn-sm" onClick={() => handleQuickRange('today')}>Today</button>
                    <button className="btn-outline-primary btn-sm" onClick={() => handleQuickRange('yesterday')}>Yesterday</button>
                    <button className="btn-outline-primary btn-sm" onClick={() => handleQuickRange('week')}>This Week</button>
                    <button className="btn-outline-primary btn-sm" onClick={() => handleQuickRange('month')}>This Month</button>
                    <button className="btn-outline-primary btn-sm" onClick={() => handleQuickRange('last_week')}>Last Week</button>
                    <button className="btn-outline-primary btn-sm" onClick={() => handleQuickRange('last_month')}>Last Month</button>
                </div>
            </div>
        </div>
    );
};
