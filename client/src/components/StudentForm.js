import React, { useState } from 'react';
import { studentAPI } from '../services/api';
import styles from './StudentForm.module.css';

const StudentForm = ({ onStudentAdded }) => {
  const [name, setName] = useState('');
  const [className, setClassName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name || !className) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);

    try {
      await studentAPI.createStudent({
        name,
        class: className,
        email
      });

      setSuccess('Student added successfully!');
      setName('');
      setClassName('');
      setEmail('');
      onStudentAdded();

      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add student');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.formContainer}>
      <h3>Add New Student</h3>

      {error && <div className={styles.error}>{error}</div>}
      {success && <div className={styles.success}>{success}</div>}

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="name">Student Name *</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter student name"
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="className">Class *</label>
          <input
            id="className"
            type="text"
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            placeholder="Enter class (e.g., 10-A)"
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="email">Email (Optional)</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email (optional)"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={styles.button}
        >
          {loading ? 'Adding...' : 'Add Student'}
        </button>
      </form>
    </div>
  );
};

export default StudentForm;
