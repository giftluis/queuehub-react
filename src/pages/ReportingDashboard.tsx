import { useEffect, useState } from 'react';
//import api from '../api/axios';
import http from '../api/http';
import type {
    ReportingDashboardResponse,
    CancellationReportResponse,
    NPSReportResponse,
    NPSTrendResponse,
    NPSByTillResponse,
    Shop
} from '../types/api';
import '../styles/ReportingDashboard.css';
import {
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell
} from 'recharts';
import { GraphicalReport } from '../components/reports/GraphicalReport';
import AbandonmentReport from '../components/reports/AbandonmentReport';
import TillPerformanceReport from '../components/reports/TillPerformanceReport';
import TillAssignmentsReport from '../components/reports/TillAssignmentsReport';
import PredictiveUtilizationReport from '../components/reports/PredictiveUtilizationReport';
import PredictiveSentimentReport from '../components/reports/PredictiveSentimentReport';
import SentimentInsightsReport from '../components/reports/SentimentInsightsReport';
import TillAvailabilityReport from '../components/reports/TillAvailabilityReport';
import TillUtilisationReport from '../components/reports/TillUtilisationReport';
import AgentUtilisationReport from '../components/reports/AgentUtilisationReport';

type ViewType =
    | 'overview'
    | 'graphical'
    | 'cancellations'
    | 'nps'
    | 'nps-by-till'
    | 'abandonment'
    | 'till-performance'
    | 'till-assignments'
    | 'predictive-utilization'
    | 'predictive-sentiment'
    | 'sentiment-insights'
    | 'till-availability'
    | 'till-utilisation'
    | 'agent-utilisation';

interface ReportingDashboardProps {
    view: ViewType;
}

export const ReportingDashboard = ({ view }: ReportingDashboardProps) => {
    // Data States
    const [overviewData, setOverviewData] = useState<ReportingDashboardResponse | null>(null);
    const [cancellationData, setCancellationData] = useState<CancellationReportResponse | null>(null);
    const [npsData, setNpsData] = useState<NPSReportResponse | null>(null);
    const [npsTrendData, setNpsTrendData] = useState<NPSTrendResponse | null>(null);
    const [npsByTillData, setNpsByTillData] = useState<NPSByTillResponse | null>(null);
    const [shops, setShops] = useState<Shop[]>([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Fetch shops once
    useEffect(() => {
        const fetchShops = async () => {
            try {
                const res = await http.get<ReportingDashboardResponse>('/reports/dashboard/');
                if (res.data && res.data.shops) {
                    // Map ReportingShop to Shop interface if needed, or just use what we have
                    // ReportingShop has id, name, location, is_active. Shop has id, name, location, is_active.
                    // They are compatible.
                    setShops(res.data.shops);
                }
            } catch (err) {
                console.error('Failed to fetch shops:', err);
            }
        };
        fetchShops();
    }, []);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                if (view === 'overview') {
                    const res = await http.get<ReportingDashboardResponse>('/reports/dashboard/');
                    setOverviewData(res.data);
                } else if (view === 'cancellations') {
                    const res = await http.get<CancellationReportResponse>('/reports/cancellation/');
                    setCancellationData(res.data);
                } else if (view === 'nps') {
                    const [npsRes, trendRes] = await Promise.all([
                        http.get<NPSReportResponse>('/reports/nps/'),
                        http.get<NPSTrendResponse>('/reports/nps/trend/')
                    ]);
                    setNpsData(npsRes.data);
                    setNpsTrendData(trendRes.data);
                } else if (view === 'nps-by-till') {
                    const res = await http.get<NPSByTillResponse>('/reports/nps/by-till/');
                    setNpsByTillData(res.data);
                }
                // Other views handle their own data fetching
            } catch (err) {
                console.error('Failed to fetch report data:', err);
                setError('Failed to load report data.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [view]);

    const renderOverview = () => {
        if (!overviewData) return null;
        const { stats, shops, services, recent_activity } = overviewData;
        return (
            <>
                {/* Page Header & Quick Actions */}
                <div className="dashboard-header-wrapper mb-4">
                    <div>
                        <h2 className="dashboard-header"><i className="bi bi-graph-up me-2"></i>QueueHub Analytics Dashboard</h2>
                        <p className="dashboard-subtitle">Real-time monitoring • Auto-refresh every 30 seconds</p>
                    </div>
                    <div className="quick-actions gap-2">
                        <a href="/kiosk" className="quick-action-btn">
                            <i className="bi bi-tv"></i> Kiosk Mode
                        </a>
                        <a href="/wallboard" className="quick-action-btn">
                            <i className="bi bi-display"></i> Wallboard View
                        </a>
                        <button className="quick-action-btn" onClick={() => window.print()}>
                            <i className="bi bi-printer"></i> Print Report
                        </button>
                        <button className="quick-action-btn" onClick={() => alert('Exporting PDF...')}>
                            <i className="bi bi-file-earmark-pdf"></i> Export PDF
                        </button>
                    </div>
                </div>

                {/* KPI Cards */}
                <div className="stats-grid">
                    <div className="stat-card">
                        <h3><i className="bi bi-ticket-perforated me-2"></i>Total Tickets Today</h3>
                        <div className="stat-value">{stats.total_tickets}</div>
                        <div className="stat-trend trend-up">
                            <i className="bi bi-arrow-up"></i>{stats.today_growth}% from yesterday
                        </div>
                    </div>
                    <div className="stat-card">
                        <h3><i className="bi bi-clock me-2"></i>Currently Waiting</h3>
                        <div className="stat-value stat-waiting">{stats.waiting_tickets}</div>
                        <div className={`stat-trend ${stats.waiting_trend > 0 ? 'trend-up' : 'trend-down'}`}>
                            <i className={`bi bi-arrow-${stats.waiting_trend > 0 ? 'up' : 'down'}`}></i>
                            {stats.waiting_trend}% change
                        </div>
                    </div>
                    <div className="stat-card">
                        <h3><i className="bi bi-hourglass-split me-2"></i>Average Wait Time</h3>
                        <div className="stat-value stat-avg-wait">{stats.avg_wait}</div>
                        <div className="stat-trend trend-neutral">
                            <i className="bi bi-dash"></i> Target: {stats.target_wait} mins
                        </div>
                    </div>
                    <div className="stat-card">
                        <h3><i className="bi bi-check-circle me-2"></i>Completed Today</h3>
                        <div className="stat-value stat-completed">{stats.completed_tickets}</div>
                        <div className="progress-container mt-2">
                            <div className="progress-bar progress-success" style={{ width: `${stats.completion_rate}%` }}></div>
                        </div>
                        <div className="stat-trend">{stats.completion_rate}% completion rate</div>
                    </div>
                </div>

                {/* Performance Metrics */}
                <div className="dashboard-section">
                    <div className="section-header">
                        <span><i className="bi bi-speedometer2 me-2"></i>Performance Metrics</span>
                        <div className="section-actions">
                            <button className="section-action-btn"><i className="bi bi-file-earmark-spreadsheet me-1"></i>CSV</button>
                            <button className="section-action-btn"><i className="bi bi-file-earmark-excel me-1"></i>Excel</button>
                        </div>
                    </div>
                    <div className="dashboard-table-wrapper">
                        <table className="dashboard-table">
                            <thead>
                                <tr>
                                    <th>Metric</th><th>Current</th><th>Target</th><th>Performance</th><th>Trend</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Service Efficiency</td>
                                    <td>{stats.efficiency}%</td>
                                    <td>90%</td>
                                    <td><div className="progress-container"><div className="progress-bar progress-primary" style={{ width: `${stats.efficiency}%` }}></div></div></td>
                                    <td>
                                        <span className={`stat-trend ${stats.efficiency >= 90 ? 'trend-up' : 'trend-down'}`}>
                                            <i className={`bi bi-arrow-${stats.efficiency >= 90 ? 'up' : 'down'}`}></i>
                                            {stats.efficiency_trend}%
                                        </span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>Customer Satisfaction</td>
                                    <td>{stats.satisfaction}%</td>
                                    <td>85%</td>
                                    <td><div className="progress-container"><div className="progress-bar progress-success" style={{ width: `${stats.satisfaction}%` }}></div></div></td>
                                    <td><span className="stat-trend trend-up"><i className="bi bi-arrow-up"></i>{stats.satisfaction_trend}%</span></td>
                                </tr>
                                <tr>
                                    <td>Staff Utilization</td>
                                    <td>{stats.utilization}%</td>
                                    <td>80%</td>
                                    <td><div className="progress-container"><div className="progress-bar progress-warning" style={{ width: `${stats.utilization}%` }}></div></div></td>
                                    <td><span className="stat-trend trend-down"><i className="bi bi-arrow-down"></i>{stats.utilization_trend}%</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Tickets by Service */}
                <div className="dashboard-section">
                    <div className="section-header">
                        <span><i className="bi bi-list-ul me-2"></i>Tickets by Service</span>
                        <div className="section-actions">
                            <a href="/services" className="section-action-btn"><i className="bi bi-plus me-1"></i>Add Service</a>
                        </div>
                    </div>
                    <div className="dashboard-table-wrapper">
                        <table className="dashboard-table">
                            <thead>
                                <tr>
                                    <th>Service</th><th>Status</th><th className="text-end">Today</th><th className="text-end">Waiting</th><th className="text-end">Avg Wait</th><th>Efficiency</th>
                                </tr>
                            </thead>
                            <tbody>
                                {services.map(s => (
                                    <tr key={s.name}>
                                        <td>{s.name}</td>
                                        <td>
                                            <span className={`status-badge ${s.is_active ? 'status-active' : 'status-waiting'}`}>
                                                <i className={`bi bi-${s.is_active ? 'play-fill' : 'pause-fill'}`}></i>
                                                {s.is_active ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td className="text-end">{s.ticket_count}</td>
                                        <td className="text-end">{s.waiting_count}</td>
                                        <td className="text-end">{s.avg_wait}</td>
                                        <td>
                                            <div className="progress-container">
                                                <div className="progress-bar progress-primary" style={{ width: `${s.efficiency}%` }}></div>
                                            </div>
                                            <small>{s.efficiency}%</small>
                                        </td>
                                    </tr>
                                ))}
                                {services.length === 0 && (
                                    <tr><td colSpan={6} className="text-center text-muted py-4">No service data available</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Active Shops & Queues */}
                <div className="dashboard-section">
                    <div className="section-header">
                        <span><i className="bi bi-shop me-2"></i>Active Shops & Queues</span>
                        <div className="section-actions">
                            <a href="/shops" className="section-action-btn"><i className="bi bi-gear me-1"></i>Manage</a>
                        </div>
                    </div>
                    <div className="dashboard-table-wrapper">
                        <table className="dashboard-table">
                            <thead>
                                <tr>
                                    <th>Shop</th><th>Location</th><th>Active Tills</th><th>Waiting</th><th>Today's Volume</th><th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {shops.map(shop => (
                                    <tr key={shop.id}>
                                        <td>
                                            <strong>{shop.name}</strong>
                                            {shop.is_active && <span className="status-badge status-active ms-2"><i className="bi bi-check"></i> Active</span>}
                                        </td>
                                        <td>{shop.location}</td>
                                        <td>{shop.active_tills}</td>
                                        <td><span className="status-badge status-waiting">{shop.waiting_tickets}</span></td>
                                        <td>
                                            <div className="metric-grid">
                                                <div className="metric-card">
                                                    <div className="metric-value">{shop.today_tickets}</div>
                                                    <div className="metric-label">Tickets</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="text-nowrap">
                                            <a href={`/shops/${shop.id}`} className="section-action-btn me-1"><i className="bi bi-eye me-1"></i>View</a>
                                            <a href={`/wallboard/${shop.id}`} className="section-action-btn me-1"><i className="bi bi-bar-chart me-1"></i>Dashboard</a>
                                        </td>
                                    </tr>
                                ))}
                                {shops.length === 0 && (
                                    <tr><td colSpan={6} className="text-center text-muted py-4">No active shops found.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="dashboard-section mb-4">
                    <div className="section-header">
                        <span><i className="bi bi-clock-history me-2"></i>Recent Activity</span>
                        <div className="section-actions">
                            <button className="section-action-btn"><i className="bi bi-download me-1"></i>Log</button>
                        </div>
                    </div>
                    <div className="dashboard-table-wrapper">
                        <table className="dashboard-table">
                            <thead>
                                <tr><th>Time</th><th>Activity</th><th>Shop</th><th>User</th><th>Status</th></tr>
                            </thead>
                            <tbody>
                                {recent_activity.map((act, idx) => (
                                    <tr key={idx}>
                                        <td>{new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                                        <td>{act.description}</td>
                                        <td>{act.shop}</td>
                                        <td>Auto</td>
                                        <td>
                                            <span className={`status-badge status-${act.status}`}>
                                                <i className={`bi bi-${act.status === 'completed' ? 'check' : act.status === 'cancelled' ? 'x' : 'clock'}`}></i>
                                                {act.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {recent_activity.length === 0 && (
                                    <tr><td colSpan={5} className="text-center text-muted py-4">No recent activity</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </>
        );
    };

    const renderGraphical = () => {
        return <GraphicalReport />;
    };

    const renderCancellations = () => {
        if (!cancellationData) return null;
        return (
            <div className="cancellation-view">
                <div className="kpi-card mb-4">
                    <div className="kpi-title">Total Cancellations</div>
                    <div className="kpi-value text-red-500">{cancellationData.total_cancellations}</div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                    {cancellationData.shops.map(shop => (
                        <div key={shop.shop} className="table-card">
                            <h3>{shop.shop} ({shop.total})</h3>
                            <div className="table-responsive">
                                <table className="data-table">
                                    <thead>
                                        <tr>
                                            <th>Reason</th>
                                            <th>Count</th>
                                            <th>% of Shop</th>
                                            <th>% of Total</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {shop.reasons.map(r => (
                                            <tr key={r.reason}>
                                                <td>{r.reason}</td>
                                                <td>{r.count}</td>
                                                <td>{r.pct_shop}%</td>
                                                <td>{r.pct_total}%</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    const renderNPS = () => {
        if (!npsData || !npsTrendData) return null;
        const COLORS = ['#4cc9f0', '#f72585', '#f8961e']; // Promoters, Detractors, Passives (mapped roughly)

        const pieData = [
            { name: 'Promoters', value: npsData.breakdown.promoters },
            { name: 'Passives', value: npsData.breakdown.passives },
            { name: 'Detractors', value: npsData.breakdown.detractors },
        ];

        return (
            <div className="nps-view">
                <div className="kpi-grid">
                    <div className="kpi-card">
                        <div className="kpi-title">Overall NPS</div>
                        <div className="kpi-value">{npsData.overall_nps}</div>
                    </div>
                    <div className="kpi-card">
                        <div className="kpi-title">Total Responses</div>
                        <div className="kpi-value">{npsData.total_responses}</div>
                    </div>
                </div>

                <div className="charts-grid">
                    <div className="chart-card">
                        <h3>NPS Breakdown</h3>
                        <div className="chart-wrapper">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={pieData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {pieData.map((_, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#fff' }} />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="chart-card">
                        <h3>NPS Trend (30 Days)</h3>
                        <div className="chart-wrapper">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={npsTrendData.trend}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                                    <XAxis dataKey="date" stroke="#888" />
                                    <YAxis stroke="#888" />
                                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#fff' }} />
                                    <Legend />
                                    <Line type="monotone" dataKey="nps" stroke="#4cc9f0" strokeWidth={2} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                <div className="table-card mt-4">
                    <h3>Shop NPS Performance</h3>
                    <div className="table-responsive">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Shop</th>
                                    <th>NPS</th>
                                    <th>Responses</th>
                                    <th>Promoters</th>
                                    <th>Detractors</th>
                                </tr>
                            </thead>
                            <tbody>
                                {npsData.shops.map(shop => (
                                    <tr key={shop.name}>
                                        <td>{shop.name}</td>
                                        <td style={{ fontWeight: 'bold', color: shop.nps_score > 0 ? '#4cc9f0' : '#f72585' }}>
                                            {shop.nps_score}
                                        </td>
                                        <td>{shop.total_responses}</td>
                                        <td>{shop.promoters}</td>
                                        <td>{shop.detractors}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        );
    };

    const renderNPSByTill = () => {
        if (!npsByTillData) return null;
        return (
            <div className="nps-by-till-view">
                <div className="table-card">
                    <h3>NPS by Till & Agent</h3>
                    <div className="table-responsive">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Shop</th>
                                    <th>Till</th>
                                    <th>Agent</th>
                                    <th>NPS</th>
                                    <th>Avg Rating</th>
                                    <th>Responses</th>
                                    <th>Promoters</th>
                                    <th>Passives</th>
                                    <th>Detractors</th>
                                </tr>
                            </thead>
                            <tbody>
                                {npsByTillData.results.map((row, idx) => (
                                    <tr key={`${row.shop}-${row.till}-${row.agent}-${idx}`}>
                                        <td>{row.shop}</td>
                                        <td>{row.till}</td>
                                        <td>{row.agent}</td>
                                        <td style={{ fontWeight: 'bold', color: row.nps > 0 ? '#4cc9f0' : '#f72585' }}>
                                            {row.nps}
                                        </td>
                                        <td>{row.avg_rating}</td>
                                        <td>{row.total}</td>
                                        <td>{row.breakdown.promoters}</td>
                                        <td>{row.breakdown.passives}</td>
                                        <td>{row.breakdown.detractors}</td>
                                    </tr>
                                ))}
                                {npsByTillData.results.length === 0 && (
                                    <tr><td colSpan={9} className="text-center text-muted py-4">No data available</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="reporting-container">


            {loading && <div className="p-4 text-white">Loading reports...</div>}
            {error && <div className="p-4 text-red-400">{error}</div>}

            {!loading && !error && (
                <div className="tab-content">
                    {view === 'overview' && renderOverview()}
                    {view === 'graphical' && renderGraphical()}
                    {view === 'cancellations' && renderCancellations()}
                    {view === 'nps' && renderNPS()}
                    {view === 'nps-by-till' && renderNPSByTill()}
                    {view === 'abandonment' && <AbandonmentReport shops={shops} />}
                    {view === 'till-performance' && <TillPerformanceReport shops={shops} />}
                    {view === 'till-assignments' && <TillAssignmentsReport shops={shops} />}
                    {view === 'predictive-utilization' && <PredictiveUtilizationReport shops={shops} />}
                    {view === 'predictive-sentiment' && <PredictiveSentimentReport shops={shops} />}
                    {view === 'sentiment-insights' && <SentimentInsightsReport shops={shops} />}
                    {view === 'till-availability' && <TillAvailabilityReport shops={shops} />}
                    {view === 'till-utilisation' && <TillUtilisationReport shops={shops} />}
                    {view === 'agent-utilisation' && <AgentUtilisationReport shops={shops} />}
                </div>
            )}
        </div>
    );
};
