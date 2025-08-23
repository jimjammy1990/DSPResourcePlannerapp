// app/_layout.tsx
import { Tabs } from 'expo-router';

export default function Layout() {
  return (
    <Tabs>
      <Tabs.Screen name="dashboard" options={{ title: 'Dashboard' }} />
      <Tabs.Screen name="planning" options={{ title: 'Planning' }} />
      <Tabs.Screen name="add-flight" options={{ title: 'Add Flight' }} />
      <Tabs.Screen name="Reports" options={{ title: 'Reports' }} />

    </Tabs>
  );
}
