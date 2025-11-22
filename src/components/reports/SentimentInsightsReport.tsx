import React, { useState, useEffect } from 'react';
import http from '../../api/http';
import { type SentimentInsightsResponse, type Shop } from '../../types/api';
import '../../styles/GraphicalReport.css';

interface SentimentInsightsReportProps {
    shops: Shop[];
}

const SentimentInsightsReport: React.FC<SentimentInsightsReportProps> = () => {
    const [data, setData] = useState<SentimentInsightsResponse | null>(null);
    const [loading, setLoading] = useState(true);

    // Define params based on the shops prop, assuming it's passed and used for filtering
    // If shops prop is not used for filtering, this might need adjustment or removal.
    // For this change, we'll assume `shops` is intended to be used to construct `params`.
    // However, the component currently doesn't destructure `shops` from props.
    // To make the code syntactically correct as per the instruction, we need to define `params`.
    // Given the component signature `() => {`, `shops` is not accessible directly.
    // Let's assume `params` is meant to be an empty object for now, or derived from internal state if filtering is intended.
    // To strictly follow the instruction and make it syntactically correct, we'll define `params` as an empty object.
    // If the intent was to filter by shops, the component signature would need to change to `({ shops }) => {`
    // and `params` would be constructed from `shops`.
    const params = {}; // Placeholder for params, as it's not defined in the original context

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await http.get<SentimentInsightsResponse>('/reports/sentiment/insights/', { params });
            setData(response.data);
        } catch (error) {
            console.error("Error fetching predictive utilization insights:", error);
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
                <h2 className="report-title">Sentiment Insights (Last 30 Days)</h2>
                <button className="btn btn-primary" onClick={fetchData}>Refresh</button>
            </div>

            {data && (
                <>
                    <div className="summary-cards">
                        <div className="card">
                            <div className="card-body">
                                <h5>Total Feedback</h5>
                                <h3>{data.summary.total}</h3>
                            </div>
                        </div>
                        <div className="card">
                            <div className="card-body">
                                <h5>Positive</h5>
                                <h3 className="text-success">{data.summary.positive}</h3>
                            </div>
                        </div>
                        <div className="card">
                            <div className="card-body">
                                <h5>Negative</h5>
                                <h3 className="text-danger">{data.summary.negative}</h3>
                            </div>
                        </div>
                        <div className="card">
                            <div className="card-body">
                                <h5>Avg Score</h5>
                                <h3>{data.summary.avg_score}</h3>
                            </div>
                        </div>
                    </div>

                    <div className="row mt-4">
                        <div className="col-md-6">
                            <h4>Top Shops</h4>
                            <table className="table table-sm">
                                <thead>
                                    <tr><th>Shop</th><th>Count</th><th>Avg Score</th></tr>
                                </thead>
                                <tbody>
                                    {data.shops?.top?.map((s, i) => (
                                        <tr key={i}>
                                            <td>{s.shop}</td>
                                            <td>{s.count}</td>
                                            <td>{s.avg_score}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="col-md-6">
                            <h4>Bottom Shops</h4>
                            <table className="table table-sm">
                                <thead>
                                    <tr><th>Shop</th><th>Count</th><th>Avg Score</th></tr>
                                </thead>
                                <tbody>
                                    {data.shops?.bottom?.map((s, i) => (
                                        <tr key={i}>
                                            <td>{s.shop}</td>
                                            <td>{s.count}</td>
                                            <td>{s.avg_score}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="mt-4">
                        <h4>Recent Negative Feedback</h4>
                        <div className="table-responsive">
                            <table className="table table-striped">
                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Shop</th>
                                        <th>Ticket</th>
                                        <th>Score</th>
                                        <th>Comment</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.negatives.map((n, i) => (
                                        <tr key={i}>
                                            <td>{n.submitted_at}</td>
                                            <td>{n.shop}</td>
                                            <td>{n.ticket}</td>
                                            <td>{n.score}</td>
                                            <td>{n.comment}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default SentimentInsightsReport;
