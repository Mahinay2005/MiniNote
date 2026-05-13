import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function NoteDetail() {
  const { id, title, description, status } = useLocalSearchParams<{ 
    id: string; 
    title: string; 
    description: string; 
    status: string 
  }>();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Stack.Screen options={{
        title: "Note Details",
        headerTintColor: '#fff',
        headerStyle: { backgroundColor: '#969696ff' }, 
      }} />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.detailCard}>
     
          <View style={[
            styles.statusBadge, 
            { backgroundColor: status === 'Done' ? '#4CAF50' : '#969696ff'}
          ]}>

            <Text style={styles.statusText}>{status}</Text>
          </View>
          <Text style={styles.label}>ID: {id}</Text>
          <Text style={styles.titleText}>{title}</Text>
          <View style={styles.divider} />
          <Text style={styles.label}>Description</Text>
          <Text style={styles.contentText}>{description}</Text>

          <Pressable style={styles.editButton} 
          onPress={() => router.push({
            pathname: "/edit",
            params: { id, title, description, status }
          })}>
            <Text style={styles.editButtonText}>Edit Note</Text>
          </Pressable>


        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#969696ff'
  },
  scrollContent: { 
    padding: 20 
  },
  detailCard: { 
    backgroundColor: 'white', 
    borderRadius: 15, 
    padding: 25, 
    minHeight: 400,
    elevation: 4 
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 15,
  },
  statusText: { 
    color: 'white', 
    fontWeight: 'bold',
    fontSize: 12 
  },
  titleText: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    color: '#333'
  },
  divider: { 
    height: 1, 
    backgroundColor: '#eee', 
    marginVertical: 20 
  },
  label: { 
    fontSize: 14, 
    color: '#999', 
    fontWeight: 'bold', 
    marginBottom: 8 
  },
  contentText: { 
    fontSize: 18, 
    lineHeight: 26, 
    color: '#444' 
  },
  editButton: {
    backgroundColor: '#728298ff',
    padding: 10,
    borderRadius: 8,
    marginTop: 16,
  },
  editButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
    textAlign: 'center',
  }
});