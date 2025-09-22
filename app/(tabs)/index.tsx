import TaskForm from '@/components/TaskForm';
import TaskList from '@/components/TaskList';
import { useTasks } from '@/hooks/useTasks';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Définir le type Task si ce n'est pas déjà fait
type Task = {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  // Ajoute d'autres champs si besoin
};

export default function HomeScreen() {
  const { tasks, loading, error, addTask, updateTask, deleteTask, refetch } = useTasks();
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleAddTask = async (taskData: Omit<Task, 'id'>) => {
    try {
      await addTask(taskData);
    } catch (err) {
      console.error('Erreur ajout tâche:', err);
    }
  };

  const handleUpdateTask = async (id: string, taskData: Partial<Task>) => {
    try {
      await updateTask(id, taskData);
    } catch (err) {
      console.error('Erreur mise à jour tâche:', err);
    }
  };

  const handleDeleteTask = async (id: string) => {
    try {
      await deleteTask(id);
    } catch (err) {
      console.error('Erreur suppression tâche:', err);
    }
  };

  const handleToggleTask = async (id: string, completed: boolean) => {
  const task = tasks.find((t: Task) => t.id === id);
  if (task) {
    await handleUpdateTask(id, { ...(task as Task), completed });
  }
};

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsFormVisible(true);
  };

  const handleFormSubmit = async (taskData: Omit<Task, 'id'>) => {
    if (editingTask) {
      await handleUpdateTask(editingTask.id, taskData);
    } else {
      await handleAddTask(taskData);
    }
    setEditingTask(null);
    setIsFormVisible(false);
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
}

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