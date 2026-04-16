import { View, Text, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import TaskItem from './TaskItem';
import { ListHeader } from './ListHeader';
import { ListEmpty } from './ListEmpty';
import { MESSAGES } from '../utils/constants';
import type { TaskListProps } from '../types';
import { colors, spacing, typography } from '../styles/theme';

const createListHeader = (tasksCount: number, completedCount: number) => (
  <ListHeader tasksCount={tasksCount} completedCount={completedCount} />
);

const createListEmpty = () => <ListEmpty />;

function TaskList({ tasks, loading, onToggle, onDelete, onEdit }: Readonly<TaskListProps>) {

  const completedCount = tasks.filter(task => task.completed).length;

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text style={styles.loadingText}>{MESSAGES.LOADING}</Text>
      </View>
    );
  }

  return (

    <FlatList
      style={styles.container}
      data={tasks}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <TaskItem
          task={item}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      )}
      ListHeaderComponent={createListHeader(tasks.length, completedCount)}
      ListEmptyComponent={createListEmpty()}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps='handled'
      keyboardDismissMode='on-drag' 
    />
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    marginTop: spacing.md,
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
  },
});

export default TaskList;