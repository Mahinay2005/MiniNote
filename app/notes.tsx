import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { deleteNote, getNotes, Note } from '../lib/database';

export default function NotesList() {
  const router = useRouter();
  const [notes, setNotes] = useState<Note[]>([]);

  const loadData = () => {
    setNotes(getNotes());
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const handleDelete = (id: number) => {
    Alert.alert("Delete Note", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      { 
        text: "Delete", 
        style: "destructive",
        onPress: () => {
          deleteNote(id);
          loadData(); 
        } 
      }
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Lists of Notes</Text>
      <Pressable 
        style={styles.topAddButton} 
        onPress={() => router.push('/add')}
      >
        <Text style={styles.topAddButtonText}>Add Note</Text>
      </Pressable>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.taskTitle}>{item.title}</Text>
            <Text style={styles.taskDescription}>{item.description}</Text>
            <Text style={styles.taskStatus}>{item.status}</Text>

            <View style={styles.buttonGroup}>
              <Pressable 
                style={styles.viewDetailsButton}
                onPress={() => router.push({ 
                  pathname: "/detail", 
                  params: { 
                    id: item.id.toString(), 
                    title: item.title, 
                    description: item.description, 
                    status: item.status 
                  } 
                })}
              >
                <Text style={styles.buttonText}>View Details</Text>
              </Pressable>

              <Pressable 
                style={styles.deleteButton}
                onPress={() => handleDelete(item.id)}
              >
                <Text style={styles.buttonText}>Delete</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
   backgroundColor: '#969696ff',
    paddingTop: 50
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginLeft: 16,
    marginBottom: 10,
    color: '#000'
  },
  topAddButton: {
    backgroundColor: '#1a1a1a', 
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginLeft: 16,
    marginBottom: 20,
    borderRadius: 8,
    alignSelf: 'flex-start'
  },
  topAddButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16
  },
  card: {
    backgroundColor: '#717171ff',
    padding: 20,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#888',
    marginBottom: 16,
  },
  taskTitle: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    color: '#000' 
  },
  taskDescription: { 
    fontSize: 16, 
    color: '#242424ff', 
    marginVertical: 4 
  },
  taskStatus: { 
    fontSize: 16, 
    fontWeight: '600', 
    marginBottom: 15,
    color: '#000',
  },
  buttonGroup: { 
    flexDirection: 'row', 
    gap: 12 
  },
  viewDetailsButton: {
    backgroundColor: '#5a81b9ff',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
  },
  deleteButton: {
    backgroundColor: '#b95a5aff', 
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: { 
    color: '#fff', 
    fontWeight: 'bold',
    fontSize: 14
  }
});