import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { useTasks } from '../hooks/useTasks';

const HomeScreen = () => {
  const { tasks, loading, error, addTask, updateTask, deleteTask, refetch } = useTasks();
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const handleAddTask = async (taskData) => {
    try {
      await addTask(taskData);
    } catch (err) {
      console.error('Erreur ajout tâche:', err);
    }
  };

  const handleUpdateTask = async (id, taskData) => {
    try {
      await updateTask(id, taskData);
    } catch (err) {
      console.error('Erreur mise à jour tâche:', err);
    }
  };

 const handleDeleteTask = async (id) => {
  try {
    await deleteTask(id);
    // Optionnel : refetch() si la liste ne se met pas à jour automatiquement
  } catch (err) {
    console.error('Erreur suppression tâche:', err);
  }
};

  const handleToggleTask = async (id, completed) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      await handleUpdateTask(id, { ...task, completed });
    }
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setIsFormVisible(true);
  };

  const handleFormSubmit = async (taskData) => {
    if (editingTask) {
      await handleUpdateTask(editingTask.id, taskData);
    } else {
      await handleAddTask(taskData);
    }
    setEditingTask(null);
  };

  const handleCloseForm = () => {
    setIsFormVisible(false);
    setEditingTask(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Ma TodoList</Text>
      
      <TaskList
        tasks={tasks}
        loading={loading}
        error={error}
        onToggle={handleToggleTask}
        onDelete={handleDeleteTask}
        onEdit={handleEditTask}
        onRefresh={refetch}
      />

      <TouchableOpacity 
        style={styles.addButton}
        onPress={() => setIsFormVisible(true)}
      >
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>

      <TaskForm
        visible={isFormVisible}
        onClose={handleCloseForm}
        onSubmit={handleFormSubmit}
        task={editingTask}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 50,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  addButton: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  addButtonText: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: -2,
  },
});

export default HomeScreen;