import React from 'react';
import { GraduationCap, LayoutDashboard, Users, UserPlus, X } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, onOpenAddModal, isOpen, onClose }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'students', label: 'Student Directory', icon: Users },
  ];

  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} />}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="brand">
            <div className="brand-icon">
              <GraduationCap size={22} />
            </div>
            <div>
              <span className="brand-title">EduCore</span>
              <span className="brand-subtitle">Student Portal</span>
            </div>
          </div>
          <button className="icon-btn mobile-only" onClick={onClose} aria-label="Close sidebar">
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-label">MENU</div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab(item.id);
                  onClose();
                }}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="nav-section-label" style={{ marginTop: '24px' }}>
            QUICK ACTIONS
          </div>
          <button
            className="nav-item"
            onClick={() => {
              onOpenAddModal();
              onClose();
            }}
          >
            <UserPlus size={18} />
            <span>Add New Student</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="system-status">
            <span className="status-dot" />
            <span>Academic Session 2026</span>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
