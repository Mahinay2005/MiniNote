import { updateNote } from "@/lib/database";
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

const StatusOptions = ['Pending', 'Done'];

export default function EditNoteScreen() {
  const params = useLocalSearchParams<{
    id: string;
    title: string;
    description: string;
    status: string;
  }>();

  const [title, setTitle] = useState(params.title || "");
  const [status, setStatus] = useState(params.status || "Pending");
  const [description, setDescription] = useState(params.description || ""); 
  const router = useRouter();

  const handleUpdate = () => {
    try {
      if (!title.trim()) {
        throw new Error("Title is required!");
      }

      updateNote(Number(params.id), title, description, status);

      Alert.alert("Success", 'Note updated!', [
        { text: "OK", onPress: () => router.replace("/notes") }
      ]);
    } catch (error) {
      Alert.alert(
        "Update Error",
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <Stack.Screen options={{ title: "Edit Note" }} />

      <ScrollView 
        style={styles.container} 
        contentContainerStyle={styles.scrollContent}
      >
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
            placeholder="Write your description here..." 
            multiline
            value={description} 
            onChangeText={setDescription} 
          />

          <Pressable onPress={handleUpdate} style={styles.saveBtn}>
            <Text style={styles.saveBtnText}>Save Changes</Text>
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
    padding: 20, 
    width: '100%',
    maxWidth: 400, 
    elevation: 5, 
  },
  saveBtn: { 
    backgroundColor: '#0a0808ff', 
    padding: 15, 
    borderRadius: 10,
    marginTop: 10,
    alignItems: 'center'
  },
  saveBtnText: { 
    color: 'white', 
    fontWeight: 'bold',
    fontSize: 16
  },
  label: { 
    fontSize: 14, 
    fontWeight: 'bold', 
    marginBottom: 8, 
    color: 'white'  
  },
  input: { 
    backgroundColor: '#d2d4d7ff', 
    padding: 12, 
    borderRadius: 8, 
    marginBottom: 20,
    color: '#000'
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