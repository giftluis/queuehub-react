import React, { useState, useEffect } from 'react';
import http from '../../api/http';
import { type PredictiveSentimentResponse, type Shop } from '../../types/api';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import '../../styles/GraphicalReport.css';

interface PredictiveSentimentReportProps {
    shops: Shop[];
}

const PredictiveSentimentReport: React.FC<PredictiveSentimentReportProps> = ({ shops }) => {
    const [data, setData] = useState<PredictiveSentimentResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [selectedShop, setSelectedShop] = useState('');

    const fetchData = async () => {
        setLoading(true);
        try {
            const params: any = {};
            if (dateFrom) params.date_from = dateFrom;
            if (dateTo) params.date_to = dateTo;
            if (selectedShop) params.shop_id = selectedShop;

            const response = await http.get<PredictiveSentimentResponse>('/reports/predictive/sentiment/', { params });
            setData(response.data);
        } catch (error) {
            console.error("Error fetching predictive sentiment:", error);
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

    // Prepare forecast data for Recharts
    const forecastData = data?.forecast.labels.map((label, index) => ({
        date: label,
        value: data.forecast.values[index]
    })) || [];

    return (
        <div className="report-container">
            <div className="report-header">
                <h2 className="report-title">Predictive Sentiment & NPS</h2>
                <div className="report-filters">
                    <div className="filter-group">
                        <label>Date From</label>
                        <input type="date" className="form-control" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
                    </div>
                    <div className="filter-group">
                        <label>Date To</label>
                        <input type="date" className="form-control" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
                    </div>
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
                <>
                    <div className="summary-cards">
                        <div className="card">
                            <div className="card-body">
                                <h5>Avg Sentiment</h5>
                                <h3>{data.summary.avg_sentiment?.toFixed(2) ?? '-'}</h3>
                            </div>
                        </div>
                        <div className="card">
                            <div className="card-body">
                                <h5>Avg Predicted NPS</h5>
                                <h3>{data.summary.avg_predicted_nps?.toFixed(1) ?? '-'}</h3>
                            </div>
                        </div>
                        <div className="card">
                            <div className="card-body">
                                <h5>Total Feedback</h5>
                                <h3>{data.summary.total_feedback}</h3>
                            </div>
                        </div>
                    </div>

                    <div className="charts-row">
                        <div className="chart-container" style={{ height: 400, width: '100%' }}>
                            <h4>Sentiment & NPS Trend</h4>
                            <ResponsiveContainer>
                                <LineChart data={data.daily}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="day" />
                                    <YAxis yAxisId="left" />
                                    <YAxis yAxisId="right" orientation="right" />
                                    <Tooltip />
                                    <Legend />
                                    <Line yAxisId="left" type="monotone" dataKey="avg_sentiment" stroke="#4b19c0" name="Avg Sentiment" />
                                    <Line yAxisId="right" type="monotone" dataKey="avg_predicted_nps" stroke="#ff6384" name="Avg Predicted NPS" />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>

                        {forecastData.length > 0 && (
                            <div className="chart-container" style={{ height: 400, width: '100%', marginTop: '2rem' }}>
                                <h4>7-Day NPS Forecast</h4>
                                <ResponsiveContainer>
                                    <LineChart data={forecastData}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="date" />
                                        <YAxis domain={[-100, 100]} />
                                        <Tooltip />
                                        <Legend />
                                        <Line type="monotone" dataKey="value" stroke="#35a2eb" strokeDasharray="5 5" name="Forecasted NPS" />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default PredictiveSentimentReport;
