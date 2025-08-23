import { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Card, TextInput, Checkbox, Text } from 'react-native-paper';
import * as DocumentPicker from 'expo-document-picker';
import * as XLSX from 'xlsx';
import { MaterialIcons } from '@expo/vector-icons';
import { v4 as uuidv4 } from 'uuid';
import Watermark from '../components/watermark';
import { storeData, getData } from '../utils/storage';
import { Flight } from '../types/types';

export default function AddFlight() {
  const [flights, setFlights] = useState<Flight[]>([]);
  const [importSuccess, setImportSuccess] = useState(false);
  const [newFlight, setNewFlight] = useState<Partial<Flight>>({});
  const [isNewCustomer, setIsNewCustomer] = useState(false);

  useEffect(() => {
    (async () => {
      const stored = await getData('flights');
      if (stored) setFlights(stored);
    })();
  }, []);

  const handleImport = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: [
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'application/vnd.ms-excel',
        'text/csv',
        'application/json',
      ],
    });
    if (result.assets && result.assets[0]) {
      const file = result.assets[0];
      try {
        const response = await fetch(file.uri);
        const arrayBuffer = await response.arrayBuffer();
        const workbook = XLSX.read(arrayBuffer, { type: 'array' });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const parsedData = XLSX.utils.sheet_to_json(sheet) as Partial<Flight>[];

        const newFlights = parsedData.map((item) => ({
          id: uuidv4(),
          airport: item.airport || '',
          airline: item.airline || '',
          departureDate: item.departureDate || '',
          departureTime: item.departureTime || '',
          aircraftType: item.aircraftType || '',
          terminal: item.terminal || '',
          flightNumber: item.flightNumber || '',
          isNewCustomer: item.isNewCustomer || false,
        }));

        const updatedFlights = [...flights, ...newFlights];
        setFlights(updatedFlights);
        await storeData('flights', updatedFlights);
        setImportSuccess(true);
        setTimeout(() => setImportSuccess(false), 3000);
      } catch (e) {
        console.error('Import error:', e);
      }
    }
  };

  const handleAddFlight = () => {
    const flight: Flight = { ...newFlight, id: uuidv4(), isNewCustomer } as Flight;
    const updated = [...flights, flight];
    setFlights(updated);
    storeData('flights', updated);
    setNewFlight({});
    setIsNewCustomer(false);
  };

  return (
    <Watermark>
      <View style={styles.container}>
        <Text variant="headlineMedium">Add Flight Data</Text>
        <Button mode="contained" onPress={handleImport} style={styles.button}>
          Import File (.xlsx, .csv, .json)
        </Button>
        {importSuccess && (
          <MaterialIcons name="check-circle" size={24} color="green" style={styles.tick} />
        )}
        <Card style={styles.card}>
          <Text variant="titleLarge">Potential New Customers</Text>
          <Text variant="bodyMedium">Add New Customer Flights</Text>
          <TextInput
            label="Airport"
            value={newFlight.airport || ''}
            onChangeText={(text: string) => setNewFlight({ ...newFlight, airport: text })}
            style={styles.input}
          />
          <TextInput
            label="Airline"
            value={newFlight.airline || ''}
            onChangeText={(text: string) => setNewFlight({ ...newFlight, airline: text })}
            style={styles.input}
          />
          <TextInput
            label="Departure Date (YYYY-MM-DD)"
            value={newFlight.departureDate || ''}
            onChangeText={(text: string) => setNewFlight({ ...newFlight, departureDate: text })}
            style={styles.input}
          />
          <TextInput
            label="Departure Time (HH:mm)"
            value={newFlight.departureTime || ''}
            onChangeText={(text: string) => setNewFlight({ ...newFlight, departureTime: text })}
            style={styles.input}
          />
          <TextInput
            label="Aircraft Type"
            value={newFlight.aircraftType || ''}
            onChangeText={(text: string) => setNewFlight({ ...newFlight, aircraftType: text })}
            style={styles.input}
          />
          <TextInput
            label="Terminal"
            value={newFlight.terminal || ''}
            onChangeText={(text: string) => setNewFlight({ ...newFlight, terminal: text })}
            style={styles.input}
          />
          <TextInput
            label="Flight Number"
            value={newFlight.flightNumber || ''}
            onChangeText={(text: string) => setNewFlight({ ...newFlight, flightNumber: text })}
            style={styles.input}
          />
          <Checkbox.Item
            label="Mark as New Customer"
            status={isNewCustomer ? 'checked' : 'unchecked'}
            onPress={() => setIsNewCustomer(!isNewCustomer)}
          />
          <Button mode="contained" onPress={handleAddFlight} style={styles.button}>
            Add Flight
          </Button>
        </Card>
        <Button
          mode="contained"
          onPress={() => alert('Visuals will refresh!')}
          style={styles.button}
        >
          Generate
        </Button>
      </View>
    </Watermark>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  button: { marginVertical: 8 },
  card: { padding: 16, marginVertical: 8 },
  input: { marginVertical: 4 },
  tick: { alignSelf: 'center', marginVertical: 8 },
});