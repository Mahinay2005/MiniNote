import { useEffect } from "react";
import { View, Text, Pressable, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { initDatabase } from "@/lib/database";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    try {
      initDatabase();
    } catch (error) {
      Alert.alert("Database Error", "Failed to initialize database");
    }
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mahinay Mini Note</Text>
      
      <Pressable 
        style={styles.mainButton} 
        onPress={() => router.push('/notes')}
      >
        <Text style={styles.buttonText}>Open My Notes</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#969696ff'
  },
  title: { 
    fontSize: 45, 
    fontWeight: 'bold', 
    marginBottom: 30, 
    color: '#110808ff',
    textAlign: 'center', 
    paddingHorizontal: 20
  },
  mainButton: {
    backgroundColor: '#1a1a1a',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    elevation: 5
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold'
  }
});