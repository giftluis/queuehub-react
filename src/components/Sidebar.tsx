import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/Sidebar.css';

const Sidebar = () => {
    const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({
        queue: true,
        scheduler: false,
        admin: false,
        monitoring: false,
        workforce: false,
        reports: false,
    });

    const toggleMenu = (menu: string) => {
        setExpandedMenus(prev => ({
            ...prev,
            [menu]: !prev[menu]
        }));
    };

    return (
        <nav className="ada-drawer">
            <div className="ada-drawer-header">
                <h5 className="ada-drawer-title">QueueHub Navigation</h5>
                <div className="ada-drawer-subtitle">Complete Management System</div>
            </div>

            <ul className="ada-list">

                {/* Dashboard Section */}
                <li className="ada-section-header">
                    <span>Dashboards</span>
                </li>

                <li>
                    <NavLink to="/reports/dashboard" className={({ isActive }) => `ada-item ${isActive ? 'is-active' : ''}`}>
                        <div className="ada-item-icon">
                            <i className="bi bi-speedometer2"></i>
                        </div>
                        <span>Analytics Dashboard</span>
                        <span className="ada-item-badge">Overview</span>
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/shop/dashboard" className={({ isActive }) => `ada-item ${isActive ? 'is-active' : ''}`}>
                        <div className="ada-item-icon">
                            <i className="bi bi-shop"></i>
                        </div>
                        <span>Shop Supervisor View</span>
                        <span className="ada-item-badge">Management</span>
                    </NavLink>
                </li>

                {/* Queue Operations Section */}
                <li className="ada-section-header">
                    <span>Queue Operations</span>
                </li>

                <li className="ada-menu-group">
                    <button
                        className={`ada-item ada-collapsible ${expandedMenus.queue ? 'expanded' : ''}`}
                        onClick={() => toggleMenu('queue')}
                        aria-expanded={expandedMenus.queue}
                    >
                        <div className="ada-item-icon">
                            <i className="bi bi-clipboard-data"></i>
                        </div>
                        <span>Queue Management</span>
                        <i className="bi bi-chevron-right ada-chevron"></i>
                    </button>
                    <ul className={`ada-sublist collapse ${expandedMenus.queue ? 'show' : ''}`}>
                        <li className="ada-subheader">Live Management</li>
                        <li>
                            <NavLink to="/" end>
                                <i className="bi bi-clock me-2"></i>
                                <span>Master Queue View</span>
                                <span className="ada-item-badge ada-badge-live">Live</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/agent/dashboard">
                                <i className="bi bi-person-workspace me-2"></i>
                                <span>My Agent Dashboard</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/tickets/reprioritise">
                                <i className="bi bi-arrow-up-circle me-2"></i>
                                <span>Reprioritise Ticket</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/till/dashboard">
                                <i className="bi bi-cash-register me-2"></i>
                                <span>My Till Dashboard</span>
                            </NavLink>
                        </li>

                        <li className="ada-subheader">Public Interfaces</li>
                        <li>
                            <NavLink to="/kiosk">
                                <i className="bi bi-tv me-2"></i>
                                <span>Kiosk Mode</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/wallboard">
                                <i className="bi bi-display me-2"></i>
                                <span>Wallboard Display</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/now-serving">
                                <i className="bi bi-megaphone me-2"></i>
                                <span>Now Serving Display</span>
                            </NavLink>
                        </li>
                    </ul>
                </li>

                {/* Scheduler Section */}
                <li className="ada-section-header">
                    <span>Scheduling</span>
                </li>

                <li className="ada-menu-group">
                    <button
                        className={`ada-item ada-collapsible ${expandedMenus.scheduler ? 'expanded' : ''}`}
                        onClick={() => toggleMenu('scheduler')}
                        aria-expanded={expandedMenus.scheduler}
                    >
                        <div className="ada-item-icon">
                            <i className="bi bi-calendar-week"></i>
                        </div>
                        <span>Appointments</span>
                        <i className="bi bi-chevron-right ada-chevron"></i>
                    </button>
                    <ul className={`ada-sublist collapse ${expandedMenus.scheduler ? 'show' : ''}`}>
                        <li className="ada-subheader">Calendar & Appointments</li>
                        <li>
                            <NavLink to="/calendar">
                                <i className="bi bi-calendar-event me-2"></i>
                                <span>Calendar Overview</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/slots">
                                <i className="bi bi-hourglass-split me-2"></i>
                                <span>Manage Slots</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/book-appointment">
                                <i className="bi bi-pencil-square me-2"></i>
                                <span>Book Appointment</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/appointments">
                                <i className="bi bi-list-check me-2"></i>
                                <span>Appointment List</span>
                            </NavLink>
                        </li>
                    </ul>
                </li>

                {/* Admin Section */}
                <li className="ada-section-header">
                    <span>Administration</span>
                </li>

                <li className="ada-menu-group">
                    <button
                        className={`ada-item ada-collapsible ${expandedMenus.admin ? 'expanded' : ''}`}
                        onClick={() => toggleMenu('admin')}
                        aria-expanded={expandedMenus.admin}
                    >
                        <div className="ada-item-icon">
                            <i className="bi bi-gear"></i>
                        </div>
                        <span>System Settings</span>
                        <i className="bi bi-chevron-right ada-chevron"></i>
                    </button>
                    <ul className={`ada-sublist collapse ${expandedMenus.admin ? 'show' : ''}`}>
                        <li className="ada-subheader">User & Role Management</li>
                        <li>
                            <NavLink to="/users">
                                <i className="bi bi-people me-2"></i>
                                <span>Manage Users</span>
                            </NavLink>
                        </li>
                        {/* Add other admin links as needed */}
                    </ul>
                </li>

                {/* Monitoring Section */}
                <li className="ada-section-header">
                    <span>Monitoring</span>
                </li>

                <li className="ada-menu-group">
                    <button
                        className={`ada-item ada-collapsible ${expandedMenus.monitoring ? 'expanded' : ''}`}
                        onClick={() => toggleMenu('monitoring')}
                        aria-expanded={expandedMenus.monitoring}
                    >
                        <div className="ada-item-icon">
                            <i className="bi bi-bell"></i>
                        </div>
                        <span>SLA Monitoring</span>
                        <i className="bi bi-chevron-right ada-chevron"></i>
                    </button>
                    <ul className={`ada-sublist collapse ${expandedMenus.monitoring ? 'show' : ''}`}>
                        <li className="ada-subheader">SLA Management</li>
                        <li>
                            <NavLink to="/sla/dashboard">
                                <i className="bi bi-speedometer me-2"></i>
                                <span>SLA Dashboard</span>
                            </NavLink>
                        </li>
                        {/* Add other monitoring links */}
                    </ul>
                </li>

                {/* Workforce Intelligence Section */}
                <li className="ada-section-header">
                    <span>Workforce Intelligence</span>
                </li>

                <li className="ada-menu-group">
                    <button
                        className={`ada-item ada-collapsible ${expandedMenus.workforce ? 'expanded' : ''}`}
                        onClick={() => toggleMenu('workforce')}
                        aria-expanded={expandedMenus.workforce}
                    >
                        <div className="ada-item-icon">
                            <i className="bi bi-person-workspace"></i>
                        </div>
                        <span>Teller Operations</span>
                        <i className="bi bi-chevron-right ada-chevron"></i>
                    </button>
                    <ul className={`ada-sublist collapse ${expandedMenus.workforce ? 'show' : ''}`}>
                        <li className="ada-subheader">Operational Actions</li>
                        <li>
                            <NavLink to="/teller/check-in">
                                <i className="bi bi-box-arrow-in-right me-2"></i>
                                <span>Check In</span>
                            </NavLink>
                        </li>
                        {/* Add other workforce links */}
                    </ul>
                </li>

                {/* Reports Section */}
                <li className="ada-section-header">
                    <span>Analytics</span>
                </li>

                <li className="ada-menu-group">
                    <button
                        className={`ada-item ada-collapsible ${expandedMenus['reports'] ? 'expanded' : ''}`}
                        onClick={() => toggleMenu('reports')}
                        aria-expanded={expandedMenus['reports']}
                    >
                        <div className="ada-item-icon">
                            <i className="bi bi-graph-up"></i>
                        </div>
                        <span>Reports & Analytics</span>
                        <i className={`bi bi-chevron-right ada-chevron`}></i>
                    </button>
                    <ul className={`ada-sublist collapse ${expandedMenus['reports'] ? 'show' : ''}`}>
                        <li>
                            <NavLink to="/reports/dashboard" className={({ isActive }) => isActive ? 'is-active' : ''}>
                                <i className="bi bi-speedometer2 me-2"></i>
                                <span>Reports Home</span>
                            </NavLink>
                        </li>
                        <li className="ada-subheader">Data Analysis</li>
                        <li>
                            <NavLink to="/reports/graphical" className={({ isActive }) => isActive ? 'is-active' : ''}>
                                <i className="bi bi-bar-chart-fill me-2"></i>
                                <span>Volumes Graphical Reports</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/reports/cancellation" className={({ isActive }) => isActive ? 'is-active' : ''}>
                                <i className="bi bi-pie-chart me-2"></i>
                                <span>Cancellation Analysis</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/reports/abandonment" className={({ isActive }) => isActive ? 'is-active' : ''}>
                                <i className="bi bi-x-circle me-2"></i>
                                <span>Abandonment Report</span>
                            </NavLink>
                        </li>

                        <li className="ada-subheader">Till & Agent Reports</li>
                        <li>
                            <NavLink to="/reports/tills/availability" className={({ isActive }) => isActive ? 'is-active' : ''}>
                                <i className="bi bi-circle-fill me-2"></i>
                                <span>Till Availability</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/reports/tills/performance" className={({ isActive }) => isActive ? 'is-active' : ''}>
                                <i className="bi bi-trophy me-2"></i>
                                <span>Till Performance</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/reports/tills/utilisation" className={({ isActive }) => isActive ? 'is-active' : ''}>
                                <i className="bi bi-battery-charging me-2"></i>
                                <span>Till Utilisation</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/reports/agents/utilisation" className={({ isActive }) => isActive ? 'is-active' : ''}>
                                <i className="bi bi-person-check me-2"></i>
                                <span>Agent Utilisation</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/reports/tills/assignments" className={({ isActive }) => isActive ? 'is-active' : ''}>
                                <i className="bi bi-person-badge me-2"></i>
                                <span>Till Assignments</span>
                            </NavLink>
                        </li>

                        <li className="ada-subheader">Customer Feedback</li>
                        <li>
                            <NavLink to="/reports/nps" className={({ isActive }) => isActive ? 'is-active' : ''}>
                                <i className="bi bi-star me-2"></i>
                                <span>NPS Survey Report</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/reports/nps-trend" className={({ isActive }) => isActive ? 'is-active' : ''}>
                                <i className="bi bi-graph-up-arrow me-2"></i>
                                <span>NPS Trend by Period</span>
                                <span className="ada-item-badge" style={{ background: '#4cc9f0', color: '#212529' }}>Trend</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/reports/nps-by-till" className={({ isActive }) => isActive ? 'is-active' : ''}>
                                <i className="bi bi-person-lines-fill me-2"></i>
                                <span>NPS by Till & Agent</span>
                            </NavLink>
                        </li>

                        <li className="ada-subheader">Predictive AI</li>
                        <li>
                            <NavLink to="/reports/predictive/utilization" className={({ isActive }) => isActive ? 'is-active' : ''}>
                                <i className="bi bi-cpu me-2"></i>
                                <span>Predictive Utilization</span>
                                <span className="ada-item-badge" style={{ background: '#ffe066', color: '#212529' }}>AI</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/reports/predictive/sentiment" className={({ isActive }) => isActive ? 'is-active' : ''}>
                                <i className="bi bi-emoji-smile me-2"></i>
                                <span>Predictive Sentiment</span>
                                <span className="ada-item-badge" style={{ background: '#ffe066', color: '#212529' }}>AI</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/reports/sentiment/insights" className={({ isActive }) => isActive ? 'is-active' : ''}>
                                <i className="bi bi-lightbulb me-2"></i>
                                <span>Sentiment Insights</span>
                            </NavLink>
                        </li>
                    </ul>
                </li>

            </ul>
        </nav>
    );
};

export default Sidebar;
