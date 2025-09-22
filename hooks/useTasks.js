import { useEffect, useState } from 'react';
import { API_BASE_URL, API_ENDPOINTS } from '../constants/api';

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.TASKS}`);
      const data = await response.json();
      setTasks(data);
      setError(null);
    } catch (err) {
      setError('Erreur lors du chargement des tâches');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (taskData) => {
    try {
      const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.TASKS}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(taskData),
      });
      const newTask = await response.json();
      setTasks(prev => [...prev, newTask]);
      return newTask;
    } catch (err) {
      setError('Erreur lors de l\'ajout de la tâche');
      throw err;
    }
  };

  const updateTask = async (id, taskData) => {
    try {
      const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.TASK_DETAIL(id)}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(taskData),
      });
      const updatedTask = await response.json();
      setTasks(prev => prev.map(task => task.id === id ? updatedTask : task));
      return updatedTask;
    } catch (err) {
      setError('Erreur lors de la mise à jour de la tâche');
      throw err;
    }
  };

  const deleteTask = async (id) => {
    try {
      await fetch(`${API_BASE_URL}${API_ENDPOINTS.TASK_DETAIL(id)}`, {
        method: 'DELETE',
      });
      setTasks(prev => prev.filter(task => task.id !== id));
    } catch (err) {
      setError('Erreur lors de la suppression de la tâche');
      throw err;
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return {
    tasks,
    loading,
    error,
    refetch: fetchTasks,
    addTask,
    updateTask,
    deleteTask,
  };
};