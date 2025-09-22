import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, loading, error, onToggle, onDelete, onEdit, onRefresh }) => {
  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <Text style={styles.retry} onPress={onRefresh}>Réessayer</Text>
      </View>
    );
  }

  if (tasks.length === 0 && !loading) {
    return (
      <View style={styles.center}>
        <Text style={styles.empty}>Aucune tâche pour le moment</Text>
        <Text style={styles.emptySubtitle}>Ajoutez votre première tâche !</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item.id?.toString()}
      renderItem={({ item }) => (
        <TaskItem
          task={item}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      )}
      refreshControl={
        <RefreshControl refreshing={loading} onRefresh={onRefresh} />
      }
      style={styles.list}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  error: {
    color: 'red',
    textAlign: 'center',
    marginBottom: 10,
  },
  retry: {
    color: '#007AFF',
    textAlign: 'center',
  },
  empty: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 5,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
});

export default TaskList;