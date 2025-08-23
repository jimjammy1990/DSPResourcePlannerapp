import { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Button } from 'react-native-paper';
import { VictoryBar, VictoryChart, VictoryAxis, VictoryTheme } from 'victory-native';
import { format, parseISO } from 'date-fns';
import Watermark from '../components/watermark'; // Ensure consistent casing
import { getData } from '../utils/storage';
import { Flight, TruckConfig } from '../types/types'; // Adjusted import path 


export default function Dashboard() {
  const [flights, setFlights] = useState<Flight[]>([]);
  const [truckConfigs, setTruckConfigs] = useState<TruckConfig[]>([]);
  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    (async () => {
      const storedFlights = (await getData('flights')) || [];
      const storedConfigs = (await getData('truckConfigs')) || [];
      setFlights(storedFlights);
      setTruckConfigs(storedConfigs);
    })();
  }, []);

  const filteredFlights = flights.filter((f) => {
    const flightDate = parseISO(f.departureDate);
    return format(flightDate, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd');
  });

  const hourlyData = Array(24)
    .fill(0)
    .map((_, i) => {
      const count = filteredFlights.filter((f) => {
        const [hour] = f.departureTime.split(':').map(Number);
        return hour === i;
      }).length;
      return { hour: i, count };
    })
    .filter((d) => d.count > 0);

  const existingCustomers = hourlyData.map((d) => ({
    hour: d.hour,
    count: filteredFlights.filter(
      (f) => !f.isNewCustomer && parseInt(f.departureTime.split(':')[0]) === d.hour
    ).length,
  }));
  const newCustomers = hourlyData.map((d) => ({
    hour: d.hour,
    count: filteredFlights.filter(
      (f) => f.isNewCustomer && parseInt(f.departureTime.split(':')[0]) === d.hour
    ).length,
  }));

  const dailyFlights = filteredFlights.length;
  const maxFlights = Math.max(...hourlyData.map((d) => d.count), 0);
  const minFlights = Math.min(...hourlyData.map((d) => d.count), 0);
  const trucksNeeded = filteredFlights.reduce((total, f) => {
    const config = truckConfigs.find((c) => c.aircraftType === f.aircraftType);
    return total + (config?.trucksNeeded || 1);
  }, 0);

  return (
    <Watermark>
      <ScrollView style={styles.container}>
        <Text variant="headlineMedium">Dashboard</Text>
        <Button mode="outlined" onPress={() => setSelectedDate(new Date())}>
          Select Date: {format(selectedDate, 'yyyy-MM-dd')}
        </Button>
        <Card style={styles.card}>
          <Text variant="titleLarge">Key Metrics</Text>
          <Text>Daily Flights: {dailyFlights}</Text>
          <Text>Max Hourly Flights: {maxFlights}</Text>
          <Text>Min Hourly Flights: {minFlights}</Text>
          <Text>Total Trucks Needed: {trucksNeeded}</Text>
        </Card>
        <Card style={styles.card}>
          <Text variant="titleLarge">Hourly Flight Counts</Text>
          {/* @ts-ignore: Temporary fix for VictoryChart children type issue */}
          <VictoryChart theme={VictoryTheme.material} domainPadding={20}>
            <VictoryAxis
              tickFormat={(t: number) => `${t}:00`}
              label="Hour"
              style={{ axisLabel: { padding: 30 } }}
            />
            <VictoryAxis
              dependentAxis
              label="Flight Count"
              style={{ axisLabel: { padding: 30 } }}
            />
            <VictoryBar
              data={existingCustomers}
              x="hour"
              y="count"
              style={{ data: { fill: '#2196F3' } }} // Blue for existing customers
            />
            <VictoryBar
              data={newCustomers}
              x="hour"
              y="count"
              style={{ data: { fill: '#FF0000' } }} // Red for new customers
            />
          </VictoryChart>
        </Card>
      </ScrollView>
    </Watermark>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  card: { marginVertical: 8, padding: 16 },
});