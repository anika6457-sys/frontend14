import React, { useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import ContactsScreen from './task1/src/screens/ContactsScreen';
import RegistrationScreen from './task2/screens/RegistrationScreen';

export default function App() {
  const [currentTask, setCurrentTask] = useState('task1');

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          {currentTask === 'task1' ? <ContactsScreen /> : <RegistrationScreen />}
        </View>

        <View style={styles.tabBar}>
          <TouchableOpacity 
            style={[styles.tabButton, currentTask === 'task1' && styles.activeTab]} 
            onPress={() => setCurrentTask('task1')}
          >
            <Text style={styles.tabText}>Task 1</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.tabButton, currentTask === 'task2' && styles.activeTab]} 
            onPress={() => setCurrentTask('task2')}
          >
            <Text style={styles.tabText}>Task 2</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { flex: 1 },
  tabBar: {
    flexDirection: 'row',
    height: 60,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: '#fff',
  },
  tabButton: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  activeTab: { backgroundColor: '#f8f9fa', borderBottomWidth: 3, borderBottomColor: '#0066cc' },
  tabText: { fontSize: 14, fontWeight: 'bold', color: '#333' },
});