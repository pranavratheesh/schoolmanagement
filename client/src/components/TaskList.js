import React, { useState, useEffect } from 'react';
import { taskAPI } from '../services/api';
import styles from './TaskList.module.css';

const TaskList = ({ onUpdate }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await taskAPI.getAllTasks();
      setTasks(response.data.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch tasks');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, currentStatus) => {
    const newStatus = currentStatus === 'Pending' ? 'Completed' : 'Pending';
    try {
      await taskAPI.updateTask(id, { status: newStatus });
      fetchTasks();
      onUpdate();
    } catch (err) {
      setError('Failed to update task status');
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await taskAPI.deleteTask(id);
        fetchTasks();
        onUpdate();
      } catch (err) {
        setError('Failed to delete task');
        console.error(err);
      }
    }
  };

  const filteredTasks = filter === 'All'
    ? tasks
    : tasks.filter(task => task.status === filter);

  if (loading) return <div className={styles.loading}>Loading tasks...</div>;

  const pendingCount = tasks.filter(t => t.status === 'Pending').length;
  const completedCount = tasks.filter(t => t.status === 'Completed').length;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3>Task List ({filteredTasks.length})</h3>
        <div className={styles.stats}>
          <span className={styles.stat}>Pending: <strong>{pendingCount}</strong></span>
          <span className={styles.stat}>Completed: <strong>{completedCount}</strong></span>
        </div>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      <div className={styles.filters}>
        {['All', 'Pending', 'Completed'].map(status => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`${styles.filterButton} ${filter === status ? styles.active : ''}`}
          >
            {status}
          </button>
        ))}
      </div>

      {filteredTasks.length === 0 ? (
        <div className={styles.empty}>
          {tasks.length === 0 ? 'No tasks assigned yet.' : `No ${filter.toLowerCase()} tasks.`}
        </div>
      ) : (
        <div className={styles.tasksList}>
          {filteredTasks.map((task) => (
            <div key={task._id} className={styles.taskCard}>
              <div className={styles.taskHeader}>
                <h4>{task.title}</h4>
                <span className={`${styles.badge} ${styles[task.status.toLowerCase()]}`}>
                  {task.status}
                </span>
              </div>

              {task.description && (
                <p className={styles.description}>{task.description}</p>
              )}

              <div className={styles.taskMeta}>
                <span className={styles.student}>
                  📚 {task.assignedStudent?.name} ({task.assignedStudent?.class})
                </span>
                <span className={styles.date}>
                  {new Date(task.createdAt).toLocaleDateString()}
                </span>
              </div>

              <div className={styles.actions}>
                <button
                  onClick={() => handleStatusChange(task._id, task.status)}
                  className={`${styles.button} ${styles.status}`}
                >
                  {task.status === 'Pending' ? 'Mark Complete' : 'Mark Pending'}
                </button>
                <button
                  onClick={() => handleDelete(task._id)}
                  className={`${styles.button} ${styles.delete}`}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskList;
