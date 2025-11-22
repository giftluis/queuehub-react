export interface User {
    id: number;
    username: string;
    email: string;
    first_name: string;
    last_name: string;
    role: 'hq_admin' | 'shop_supervisor' | 'shop_assistant' | 'shop_manager' | 'ehod';
    shop: number | null; // ID of the shop
}

export interface Shop {
    id: number;
    name: string;
    location: string;
    is_active: boolean;
}

export interface ReportingStats {
    total_tickets: number;
    today_growth: number;
    waiting_tickets: number;
    waiting_trend: number;
    avg_wait: string;
    target_wait: number;
    completed_tickets: number;
    completion_rate: number;
    efficiency: number;
    efficiency_trend: number;
    satisfaction: number;
    satisfaction_trend: number;
    utilization: number;
    utilization_trend: number;
}

export interface ReportingShop {
    id: number;
    name: string;
    location: string;
    is_active: boolean;
    active_tills: number;
    waiting_tickets: number;
    today_tickets: number;
}

export interface ReportingService {
    name: string;
    is_active: boolean;
    ticket_count: number;
    waiting_count: number;
    avg_wait: string;
    efficiency: number;
}

export interface ReportingActivity {
    timestamp: string;
    description: string;
    shop: string;
    status: string;
}

export interface ReportingDashboardResponse {
    stats: ReportingStats;
    shops: ReportingShop[];
    services: ReportingService[];
    recent_activity: ReportingActivity[];
}

// Graphical Report Types
export interface GraphicalReportResponse {
    summary: {
        total_tickets: number;
        avg_wait_minutes: number | null;
        completion_rate: number;
        peak_unit_value: string | null;
        peak_unit_count: number;
    };
    chart: {
        labels: string[];
        datasets: {
            label: string;
            data: number[];
            backgroundColor: string;
        }[];
    };
    meta: {
        date_from: string;
        date_to: string;
        shop_name: string;
    };
}

// Cancellation Report Types
export interface CancellationReasonStat {
    reason: string;
    count: number;
    pct_shop: number;
    pct_total: number;
}

export interface CancellationShopReport {
    shop: string;
    total: number;
    reasons: CancellationReasonStat[];
}

export interface CancellationReportResponse {
    total_cancellations: number;
    shops: CancellationShopReport[];
}

// NPS Report Types
export interface NPSBreakdown {
    promoters: number;
    passives: number;
    detractors: number;
}

export interface NPSShopReport {
    name: string;
    nps_score: number;
    total_responses: number;
    promoters: number;
    passives: number;
    detractors: number;
}

export interface NPSReportResponse {
    overall_nps: number;
    total_responses: number;
    breakdown: NPSBreakdown;
    shops: NPSShopReport[];
}

export interface NPSTillAgentResult {
    shop: string;
    till: string;
    agent: string;
    total: number;
    nps: number;
    avg_rating: number | null;
    breakdown: NPSBreakdown;
}

export interface NPSByTillResponse {
    results: NPSTillAgentResult[];
}

export interface NPSTrendPoint {
    date: string;
    nps: number;
    promoters: number;
    detractors: number;
    total: number;
}

export interface NPSTrendResponse {
    trend: NPSTrendPoint[];
    meta: {
        date_from: string;
        date_to: string;
    };
}

export interface Service {
    id: number;
    name: string;
    description: string;
    average_duration: number;
}

export interface Customer {
    id: number;
    name: string;
    phone_number: string;
    email?: string;
}

export interface QueueTicket {
    id: number;
    ticket_number: string;
    status: 'waiting' | 'serving' | 'completed' | 'cancelled' | 'noshow' | 'on_hold';
    created_at: string;
    served_at?: string;
    completed_at?: string;
    service: Service; // Serializer expands this
    shop: Shop;     // Serializer expands this
    customer: number; // ID, or object if expanded
    priority: number;
    wait_time?: number; // Calculated field
}

export interface AuthResponse {
    access: string;
    refresh: string;
    user?: User; // Depending on custom login response, might need to fetch /me
}

// Abandonment Report
export interface AbandonmentRow {
    id: number;
    ticket_number: string;
    customer: string;
    service: string;
    shop: string;
    channel: string;
    created_at: string;
    completed_at: string | null;
    minutes_waited: number;
    status: string;
    nps_score?: number | null;
}

export interface AbandonmentReportResponse {
    rows: AbandonmentRow[];
    summary: {
        count: number;
        avg_minutes: number;
        channel_counts: Record<string, number>;
        status_breakdown: {
            noshow: number;
            cancelled: number;
        };
        nps_percent: number | null;
        corr_hint: string | null;
    };
}

// Till Performance
export interface TillPerformanceRow {
    name: string;
    shop_name: string;
    tickets_served: number;
    avg_wait_time: number | null;
    avg_rating: number | null;
    last_updated: string | null;
}

export interface TillPerformanceResponse {
    results: TillPerformanceRow[];
}

// Till Assignments
export interface TillAssignmentRow {
    shop: string;
    till: string;
    user: string | null;
    role: string | null;
    status: string;
}

export interface TillAssignmentsResponse {
    results: TillAssignmentRow[];
}

// Predictive Utilization
export interface PredictiveUtilizationRow {
    shop_name: string;
    avg_predicted: number | null;
    avg_actual: number | null;
    avg_error: number | null;
    sum_predicted: number | null;
    sum_actual: number | null;
    variance: number;
    volume_diff: number;
}

export interface PredictiveUtilizationResponse {
    results: PredictiveUtilizationRow[];
}

// Predictive Sentiment
export interface PredictiveSentimentResponse {
    daily: {
        day: string;
        avg_sentiment: number | null;
        avg_predicted_nps: number | null;
        count: number;
        positive: number;
        neutral: number;
        negative: number;
    }[];
    summary: {
        avg_sentiment: number | null;
        avg_predicted_nps: number | null;
        total_feedback: number;
        positive: number;
        neutral: number;
        negative: number;
        promoters: number;
        passives: number;
        detractors: number;
    };
    forecast: {
        labels: string[];
        values: number[];
    };
}

// Sentiment Insights
export interface SentimentInsightsResponse {
    summary: {
        total: number;
        positive: number;
        neutral: number;
        negative: number;
        avg_score: number;
    };
    trend: {
        date: string;
        positive: number;
        neutral: number;
        negative: number;
        avg_score: number;
    }[];
    shops: {
        top: { shop: string; count: number; avg_score: number; pct_negative: number }[];
        bottom: { shop: string; count: number; avg_score: number; pct_negative: number }[];
    };
    negatives: {
        ticket: string;
        shop: string;
        score: number;
        comment: string;
        submitted_at: string;
    }[];
    since: string;
    through: string;
}

// Till Availability
export interface TillAvailabilityRow {
    shop_name: string;
    till_name: string;
    is_active: boolean;
    agent: string | null;
    agent_role: string | null;
    open_tickets: number;
    last_activity: string | null;
    status_label: string;
    badge_class: string;
}

export interface TillAvailabilityResponse {
    results: TillAvailabilityRow[];
    summary?: any;
}

// Till Utilisation
export interface TillUtilisationRow {
    shop_name: string;
    till_name: string;
    tickets: number;
    utilisation_pct: number;
    avg_handle: string;
    avg_wait: string;
    busy_minutes: number;
}

export interface TillUtilisationResponse {
    results: TillUtilisationRow[];
    summary: {
        window_days: number;
        total_tills: number;
        total_tickets: number;
        overall_utilisation: number;
        window_label: string;
    };
}

// Agent Utilisation
export interface AgentUtilisationRow {
    shop_name: string;
    till_name: string;
    agent_username: string;
    agent_role: string | null;
    tickets: number;
    busy_minutes: number;
    utilisation_pct: number;
    avg_handle: string;
    avg_wait: string;
}

export interface AgentUtilisationResponse {
    results: AgentUtilisationRow[];
    summary: {
        window_days: number;
        total_assignments: number;
        total_tickets: number;
        overall_utilisation: number;
        window_label: string;
    };
}
