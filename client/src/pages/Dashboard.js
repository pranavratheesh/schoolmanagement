import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import StudentList from '../components/StudentList';
import StudentForm from '../components/StudentForm';
import TaskList from '../components/TaskList';
import TaskForm from '../components/TaskForm';
import styles from './Dashboard.module.css';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('students');
  const [refreshStudents, setRefreshStudents] = useState(0);
  const [refreshTasks, setRefreshTasks] = useState(0);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleStudentAdded = () => {
    setRefreshStudents(refreshStudents + 1);
  };

  const handleTaskAdded = () => {
    setRefreshTasks(refreshTasks + 1);
  };

  return (
    <div className={styles.container}>
      <nav className={styles.navbar}>
        <div className={styles.navContent}>
          <h1 className={styles.logo}>School Management System</h1>
          <div className={styles.userInfo}>
            <span className={styles.userEmail}>{user?.email}</span>
            <button onClick={handleLogout} className={styles.logoutButton}>
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className={styles.mainContent}>
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${activeTab === 'students' ? styles.active : ''}`}
            onClick={() => setActiveTab('students')}
          >
            Students
          </button>
          <button
            className={`${styles.tab} ${activeTab === 'tasks' ? styles.active : ''}`}
            onClick={() => setActiveTab('tasks')}
          >
            Tasks
          </button>
        </div>

        <div className={styles.content}>
          {activeTab === 'students' && (
            <div className={styles.section}>
              <h2>Student Management</h2>
              <StudentForm onStudentAdded={handleStudentAdded} />
              <StudentList key={refreshStudents} onUpdate={handleStudentAdded} />
            </div>
          )}

          {activeTab === 'tasks' && (
            <div className={styles.section}>
              <h2>Task / Assignment Management</h2>
              <TaskForm onTaskAdded={handleTaskAdded} />
              <TaskList key={refreshTasks} onUpdate={handleTaskAdded} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
