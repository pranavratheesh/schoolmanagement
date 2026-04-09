import React, { useState, useEffect } from 'react';
import { taskAPI, studentAPI } from '../services/api';
import styles from './TaskForm.module.css';

const TaskForm = ({ onTaskAdded }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [assignedStudent, setAssignedStudent] = useState('');
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await studentAPI.getAllStudents();
      setStudents(response.data.data);
    } catch (err) {
      console.error('Failed to fetch students', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!title || !assignedStudent) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);

    try {
      await taskAPI.createTask({
        title,
        description,
        assignedStudent
      });

      setSuccess('Task assigned successfully!');
      setTitle('');
      setDescription('');
      setAssignedStudent('');
      onTaskAdded();

      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to assign task');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.formContainer}>
      <h3>Assign New Task</h3>

      {error && <div className={styles.error}>{error}</div>}
      {success && <div className={styles.success}>{success}</div>}

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="title">Task Title *</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task title"
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter task description (optional)"
            rows="3"
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="student">Assign to Student *</label>
          <select
            id="student"
            value={assignedStudent}
            onChange={(e) => setAssignedStudent(e.target.value)}
            required
          >
            <option value="">Select a student</option>
            {students.map((student) => (
              <option key={student._id} value={student._id}>
                {student.name} ({student.class})
              </option>
            ))}
          </select>
          {students.length === 0 && (
            <small className={styles.warning}>No students available. Add a student first.</small>
          )}
        </div>

        <button
          type="submit"
          disabled={loading || students.length === 0}
          className={styles.button}
        >
          {loading ? 'Assigning...' : 'Assign Task'}
        </button>
      </form>
    </div>
  );
};

export default TaskForm;
