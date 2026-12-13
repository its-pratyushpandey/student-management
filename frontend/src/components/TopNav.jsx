import React from 'react';
import { Menu, Search, Plus } from 'lucide-react';

const TopNav = ({ searchQuery, setSearchQuery, onOpenAddModal, onToggleSidebar }) => {
  return (
    <header className="topnav">
      <div className="topnav-left">
        <button
          className="icon-btn mobile-only"
          onClick={onToggleSidebar}
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>
        <div>
          <h1 className="page-title">Student Management</h1>
          <p className="page-subtitle">Manage student enrollment, departments, and records</p>
        </div>
      </div>

      <div className="topnav-right">
        <div className="search-box">
          <Search size={17} className="search-icon" />
          <input
            type="text"
            placeholder="Search by name, roll no, dept..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search students"
          />
          {searchQuery && (
            <button
              className="clear-search"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>

        <button className="btn btn-primary" onClick={onOpenAddModal}>
          <Plus size={18} />
          <span>Add Student</span>
        </button>
      </div>
    </header>
  );
};

export default TopNav;
