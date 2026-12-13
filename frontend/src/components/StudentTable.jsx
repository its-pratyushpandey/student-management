import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pencil, Trash2, Users } from 'lucide-react';

const StudentTable = ({ students, loading, onEdit, onDelete }) => {
  if (loading) {
    return (
      <div className="card table-card">
        <div className="empty-state">
          <div className="spinner" />
          <p>Loading student records...</p>
        </div>
      </div>
    );
  }

  if (!students.length) {
    return (
      <div className="card table-card">
        <div className="empty-state">
          <div className="empty-icon">
            <Users size={28} />
          </div>
          <h3>No student records found</h3>
          <p>Add a new student or adjust your search filter to view records.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card table-card">
      <div className="table-header-bar">
        <div>
          <h2>Student Directory</h2>
          <span className="record-count">{students.length} total records</span>
        </div>
      </div>

      <div className="table-responsive">
        <table className="student-table">
          <thead>
            <tr>
              <th>Roll Number</th>
              <th>Student Name</th>
              <th>Email Address</th>
              <th>Department</th>
              <th>Year</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence initial={false}>
              {students.map((student) => (
                <motion.tr
                  key={student._id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.18 }}
                >
                  <td>
                    <span className="roll-badge">{student.rollNumber}</span>
                  </td>
                  <td>
                    <div className="student-name-cell">
                      <div className="avatar">
                        {student.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-medium">{student.name}</span>
                    </div>
                  </td>
                  <td className="text-muted">{student.email}</td>
                  <td>
                    <span className="dept-tag">{student.department}</span>
                  </td>
                  <td>
                    <span className="year-pill">{student.year}</span>
                  </td>
                  <td className="text-right">
                    <div className="action-buttons">
                      <button
                        className="action-btn edit"
                        onClick={() => onEdit(student)}
                        title="Edit student"
                        aria-label={`Edit ${student.name}`}
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        className="action-btn delete"
                        onClick={() => onDelete(student)}
                        title="Delete student"
                        aria-label={`Delete ${student.name}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentTable;
