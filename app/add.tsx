import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { addNote } from '../lib/database';

const StatusOptions = ['Pending', 'Done'];

export default function AddNote() {
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState('Pending'); 
  const [description, setDescription] = useState('');
  const router = useRouter();

  const handleSave = () => {
    try {
      if (!title.trim() || !description.trim()) {
        throw new Error("Title and Description are required!");
      }

      addNote(title, description, status);

      Alert.alert("Success", "Note saved!", [
        { text: "OK", onPress: () => router.back() }
      ]);
    } catch (error: any) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Stack.Screen options={{
        title: "Add Note",
        headerRight: () => (
          <Pressable onPress={handleSave} style={styles.saveBtn}>
            <Text style={styles.saveBtnText}>Save Note</Text>
          </Pressable>
        ),
      }} />

      <View style={styles.formCard}>
        <Text style={styles.label}>Title</Text>
        <TextInput 
          style={styles.input} 
          placeholder="Enter note title" 
          value={title} 
          onChangeText={setTitle} 
        />

        <Text style={styles.label}>Status</Text>
        <View style={styles.pickerContainer}>
          {['Pending', 'Done'].map((stat) => (
            <Pressable 
              key={stat} 
              onPress={() => setStatus(stat)}
              style={[styles.option, status === stat && styles.selectedOption]}
            >
              <Text style={[styles.optionText, status === stat && styles.selectedOptionText]}>{stat}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.label}>Description</Text>
        <TextInput 
          style={[styles.input, styles.textArea]} 
          placeholder="Write your note here..." 
          multiline
          value={description} 
          onChangeText={setDescription} 
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#969696ff',
    padding: 16 
  },
  saveBtn: { 
    backgroundColor: '#878484ff', 
    paddingHorizontal: 12, 
    paddingVertical: 6, 
    borderRadius: 6 
   },
  saveBtnText: { 
    color: 'white', 
    fontWeight: 'bold' 
  },
  formCard: { 
    backgroundColor: '#717171ff',
    borderRadius: 10, 
    padding: 20, 
    marginTop: 10 
  },
  label: { 
    fontSize: 14, 
    fontWeight: 'bold', 
    marginBottom: 8, 
    color: '#333' 
  },
  input: { 
    backgroundColor: '#d2d4d7ff', 
    padding: 12, 
    borderRadius: 8, 
    marginBottom: 20 
  },
  textArea: { 
    height: 120, 
    textAlignVertical: 'top' 
  },
  pickerContainer: { 
    flexDirection: 'row', 
    gap: 8, 
    marginBottom: 20 
  },
  option: { 
    flex: 1, 
    padding: 10, 
    borderWidth: 1, 
    borderColor: '#cecacaff', 
    borderRadius: 8, 
    alignItems: 'center' 
  },
  selectedOption: { 
    backgroundColor: '#b1afafff', 
    borderColor: '#333333ff' 
  },
  optionText: { 
    color: '#333' 
  },
  selectedOptionText: { 
    color: 'white', 
    fontWeight: 'bold' 
  },
});