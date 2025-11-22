import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Sidebar from './Sidebar';
import '../styles/Layout.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const Layout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="layout-container">
            <aside className="sidebar-container">
                <Sidebar />

                <div className="sidebar-footer">
                    <div className="user-profile">
                        <div className="user-avatar">
                            <i className="bi bi-person-circle"></i>
                        </div>
                        <div className="user-info">
                            <span className="user-name">{user?.first_name || user?.username}</span>
                            <span className="user-role">{user?.role?.replace('_', ' ')}</span>
                        </div>
                    </div>
                    <button onClick={handleLogout} className="logout-button" title="Logout">
                        <i className="bi bi-box-arrow-right"></i>
                    </button>
                </div>
            </aside>

            <main className="main-content">
                <header className="app-header">
                    <div className="header-left">
                        {/* Breadcrumbs or page title could go here */}
                    </div>
                    <div className="header-right">
                        <button className="icon-button">
                            <i className="bi bi-bell"></i>
                        </button>
                        <button className="icon-button">
                            <i className="bi bi-gear"></i>
                        </button>
                    </div>
                </header>
                <div className="content-wrapper">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Layout;
