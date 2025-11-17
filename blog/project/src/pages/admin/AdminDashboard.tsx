import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminBlogManager from './AdminBlogManager';
import AdminCommentManager from './AdminCommentManager';
import AdminUserManager from './AdminUserManager';

export const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('blogs');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  if (user?.role !== 'admin') {
    return (
      <div className="container" style={{ marginTop: '2rem' }}>
        <div className="alert alert-error">
          You do not have permission to access the admin panel
        </div>
        <button
          onClick={() => navigate('/')}
          className="btn btn-primary"
        >
          Go Home
        </button>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <aside className={`admin-sidebar ${mobileMenuOpen ? 'active' : ''}`}>
        <ul className="admin-sidebar-menu">
          <li
            className={`admin-sidebar-item ${activeSection === 'blogs' ? 'active' : ''}`}
            onClick={() => {
              setActiveSection('blogs');
              setMobileMenuOpen(false);
            }}
          >
            <a href="#blogs">Manage Blogs</a>
          </li>
          <li
            className={`admin-sidebar-item ${activeSection === 'comments' ? 'active' : ''}`}
            onClick={() => {
              setActiveSection('comments');
              setMobileMenuOpen(false);
            }}
          >
            <a href="#comments">Manage Comments</a>
          </li>
          <li
            className={`admin-sidebar-item ${activeSection === 'users' ? 'active' : ''}`}
            onClick={() => {
              setActiveSection('users');
              setMobileMenuOpen(false);
            }}
          >
            <a href="#users">Manage Users</a>
          </li>
        </ul>
      </aside>

      <main className="admin-content">
        {activeSection === 'blogs' && <AdminBlogManager />}
        {activeSection === 'comments' && <AdminCommentManager />}
        {activeSection === 'users' && <AdminUserManager />}
      </main>
    </div>
  );
};
