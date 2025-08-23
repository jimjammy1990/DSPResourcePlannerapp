import { View, Text, StyleSheet } from 'react-native';

export default function Watermark({ children }: { children: React.ReactNode }) {
  return (
    <View style={styles.container}>
      {children}
      <Text style={styles.watermark}>App Developer – James Webb 2025</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, position: 'relative' },
  watermark: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    fontSize: 12,
    color: 'white',
    opacity: 0.5,
  },
});
