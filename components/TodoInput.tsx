import React from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

interface TodoInputProps {
  input: string;
  setInput: (text: string) => void;
  addItem: () => void;
}

const TodoInput = ({ input, setInput, addItem }: TodoInputProps) => (
  <View style={styles.inputRow}>
    <TextInput
      style={styles.input}
      value={input}
      onChangeText={setInput}
      placeholder="Enter task"
    />
    <Button title="Save" onPress={addItem} />
  </View>
);

const styles = StyleSheet.create({
  inputRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    padding: 8,
    marginRight: 8,
  },
});

export default TodoInput;