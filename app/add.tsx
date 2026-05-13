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
    <View style={{ flex: 1 }}>
      <Stack.Screen options={{ title: "Add Note" }} />

      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.formCard}>
          <Text style={styles.label}>Title</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Enter note title" 
            placeholderTextColor="#666"
            value={title} 
            onChangeText={setTitle} 
          />

          <Text style={styles.label}>Status</Text>
          <View style={styles.pickerContainer}>
            {StatusOptions.map((stat) => (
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
            placeholderTextColor="#666"
            multiline
            value={description} 
            onChangeText={setDescription} 
          />

          <Pressable onPress={handleSave} style={styles.saveBtn}>
            <Text style={styles.saveBtnText}>Save Note</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#222', 
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20 
  },
  formCard: { 
    backgroundColor: '#717171ff',
    borderRadius: 15,
    padding: 25, 
    width: '100%',
    maxWidth: 400,
    elevation: 5
  },
  saveBtn: { 
    backgroundColor: '#0a0808ff', 
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    alignItems: 'center',
  },
  saveBtnText: { 
    color: 'white', 
    fontWeight: 'bold',
    fontSize: 16,
  },
  label: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    marginBottom: 8, 
    color: '#000' 
  },
  input: { 
    backgroundColor: '#d2d4d7ff', 
    padding: 12, 
    borderRadius: 8, 
    marginBottom: 20,
    color: '#000'
  },
  textArea: { 
    height: 150, 
    textAlignVertical: 'top' 
  },
  pickerContainer: { 
    flexDirection: 'row', 
    gap: 8, 
    marginBottom: 20 
  },
  option: { 
    flex: 1, 
    padding: 12, 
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