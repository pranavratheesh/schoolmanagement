import React, { useState, useEffect } from 'react';
import { studentAPI } from '../services/api';
import styles from './StudentList.module.css';

const StudentList = ({ onUpdate }) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await studentAPI.getAllStudents();
      setStudents(response.data.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch students');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (student) => {
    setEditingId(student._id);
    setEditData({
      name: student.name,
      class: student.class,
      email: student.email
    });
  };

  const handleSave = async (id) => {
    try {
      await studentAPI.updateStudent(id, {
        name: editData.name,
        class: editData.class,
        email: editData.email
      });
      setEditingId(null);
      fetchStudents();
      onUpdate();
    } catch (err) {
      setError('Failed to update student');
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await studentAPI.deleteStudent(id);
        fetchStudents();
        onUpdate();
      } catch (err) {
        setError('Failed to delete student');
        console.error(err);
      }
    }
  };

  if (loading) return <div className={styles.loading}>Loading students...</div>;

  return (
    <div className={styles.container}>
      <h3>Student List ({students.length})</h3>

      {error && <div className={styles.error}>{error}</div>}

      {students.length === 0 ? (
        <div className={styles.empty}>No students added yet. Add a student to get started!</div>
      ) : (
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Class</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student._id}>
                  <td>
                    {editingId === student._id ? (
                      <input
                        type="text"
                        value={editData.name}
                        onChange={(e) =>
                          setEditData({ ...editData, name: e.target.value })
                        }
                      />
                    ) : (
                      student.name
                    )}
                  </td>
                  <td>
                    {editingId === student._id ? (
                      <input
                        type="text"
                        value={editData.class}
                        onChange={(e) =>
                          setEditData({ ...editData, class: e.target.value })
                        }
                      />
                    ) : (
                      student.class
                    )}
                  </td>
                  <td>
                    {editingId === student._id ? (
                      <input
                        type="email"
                        value={editData.email}
                        onChange={(e) =>
                          setEditData({ ...editData, email: e.target.value })
                        }
                      />
                    ) : (
                      student.email || '-'
                    )}
                  </td>
                  <td className={styles.actions}>
                    {editingId === student._id ? (
                      <>
                        <button
                          onClick={() => handleSave(student._id)}
                          className={`${styles.button} ${styles.save}`}
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className={`${styles.button} ${styles.cancel}`}
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => handleEdit(student)}
                          className={`${styles.button} ${styles.edit}`}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(student._id)}
                          className={`${styles.button} ${styles.delete}`}
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default StudentList;
