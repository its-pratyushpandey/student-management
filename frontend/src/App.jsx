import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Users, Building2, GraduationCap, CheckCircle2, AlertCircle } from 'lucide-react';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import StudentTable from './components/StudentTable';
import StudentFormModal from './components/StudentFormModal';
import {
  fetchStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from './services/api';

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  const loadStudents = async () => {
    try {
      setLoading(true);
      const data = await fetchStudents();
      setStudents(data);
    } catch (error) {
      showToast(
        error.response?.data?.message || 'Unable to connect to server',
        'error'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const filteredStudents = useMemo(() => {
    if (!searchQuery.trim()) return students;
    const q = searchQuery.toLowerCase();
    return students.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.rollNumber.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.department.toLowerCase().includes(q) ||
        s.year.toLowerCase().includes(q)
    );
  }, [students, searchQuery]);

  const stats = useMemo(() => {
    const uniqueDepartments = new Set(students.map((s) => s.department)).size;
    const finalYearCount = students.filter((s) => s.year === '4th Year').length;
    return [
      {
        label: 'Total Students',
        value: students.length,
        icon: Users,
        accent: 'navy',
      },
      {
        label: 'Departments',
        value: uniqueDepartments,
        icon: Building2,
        accent: 'slate',
      },
      {
        label: 'Final Year Students',
        value: finalYearCount,
        icon: GraduationCap,
        accent: 'blue',
      },
    ];
  }, [students]);

  const handleOpenAddModal = () => {
    setEditingStudent(null);
    setModalOpen(true);
  };

  const handleOpenEditModal = (student) => {
    setEditingStudent(student);
    setModalOpen(true);
  };

  const handleFormSubmit = async (formData) => {
    setSubmitting(true);
    try {
      if (editingStudent) {
        const updated = await updateStudent(editingStudent._id, formData);
        setStudents((prev) =>
          prev.map((s) => (s._id === updated._id ? updated : s))
        );
        showToast('Student record updated successfully');
      } else {
        const created = await addStudent(formData);
        setStudents((prev) => [created, ...prev]);
        showToast('New student added successfully');
      }
      setModalOpen(false);
      setEditingStudent(null);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteStudent = async (student) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${student.name} (${student.rollNumber})?`
    );
    if (!confirmed) return;

    try {
      await deleteStudent(student._id);
      setStudents((prev) => prev.filter((s) => s._id !== student._id));
      showToast('Student record deleted');
    } catch (error) {
      showToast(
        error.response?.data?.message || 'Failed to delete student',
        'error'
      );
    }
  };

  return (
    <div className="app-layout">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAddModal={handleOpenAddModal}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="main-wrapper">
        <TopNav
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onOpenAddModal={handleOpenAddModal}
          onToggleSidebar={() => setSidebarOpen(true)}
        />

        <main className="main-content">
          {toast && (
            <motion.div
              className={`toast ${toast.type}`}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {toast.type === 'success' ? (
                <CheckCircle2 size={18} />
              ) : (
                <AlertCircle size={18} />
              )}
              <span>{toast.message}</span>
            </motion.div>
          )}

          {activeTab === 'dashboard' && (
            <section className="stats-grid">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    className="card stat-card"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.05 }}
                  >
                    <div className="stat-info">
                      <span className="stat-label">{stat.label}</span>
                      <span className="stat-value">{stat.value}</span>
                    </div>
                    <div className={`stat-icon ${stat.accent}`}>
                      <Icon size={22} />
                    </div>
                  </motion.div>
                );
              })}
            </section>
          )}

          <StudentTable
            students={filteredStudents}
            loading={loading}
            onEdit={handleOpenEditModal}
            onDelete={handleDeleteStudent}
          />
        </main>
      </div>

      <StudentFormModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingStudent(null);
        }}
        onSubmit={handleFormSubmit}
        editingStudent={editingStudent}
        submitting={submitting}
      />
    </div>
  );
}

export default App;
