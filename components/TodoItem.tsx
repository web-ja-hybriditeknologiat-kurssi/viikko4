import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';

interface Item {
  id: string;
  name: string;
  completed: boolean;
}

interface TodoItemProps {
  item: Item;
  toggleItem: (id: string) => void;
}

const TodoItem = ({ item, toggleItem }: TodoItemProps) => (
  <TouchableOpacity
    style={styles.itemRow}
    onPress={() => toggleItem(item.id)}
    activeOpacity={0.7}
  >
    <Text style={[
      styles.itemText,
      item.completed && styles.completedText
    ]}>
      {item.name}
    </Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  itemRow: {
    backgroundColor: '#f9f9f9',
    borderBottomWidth: 1,
    borderColor: '#eee',
    padding: 16,
  },
  itemText: {
    fontSize: 16,
  },
  completedText: {
    textDecorationLine: 'line-through',
  },
});

export default TodoItem;