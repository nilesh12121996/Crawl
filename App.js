import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Button, Image, StyleSheet, Text, View } from 'react-native';

import Sidebar from './navigation/Sidebar';

export default function App() {
  let search = window.location.search;
  let params = new URLSearchParams(search);
  // let foo = params.get('query');
  return (
    <Sidebar/>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
