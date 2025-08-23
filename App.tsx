import { Tabs } from 'expo-router';  // If using Expo Router; otherwise use React Navigation
import React from 'react';
// Note: Expo now uses expo-router by default. If your init used it, proceed. Else, adjust to React Navigation.

export default function Layout() {
  return (
    <Tabs>
      <Tabs.Screen name="add-flights" options={{ title: 'Add Flight' }} />
      <Tabs.Screen name="dashboard" options={{ title: 'Dashboard' }} />
      <Tabs.Screen name="planning" options={{ title: 'Planning' }} />
      <Tabs.Screen name="Reports" options={{ title: 'Reports' }} />
    </Tabs>
  );
}