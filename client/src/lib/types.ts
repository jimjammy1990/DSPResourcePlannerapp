import { type Flight, type AircraftConfig, type StaffSchedule, type Parameter } from "@shared/schema";

export interface FilterState {
  region: string;
  airport: string;
  airlines: string[];
}

export interface FlightInput {
  flightNumber: string;
  date: string;
  departureTime: string;
  aircraftType: string;
  terminal: string;
  airline: string;
  airport: string;
  region: string;
  isNewCustomer: boolean;
}

export interface KPIData {
  todayFlights: number;
  trucksNeeded: number;
  peakHour: string;
  peakHourAircraft: number;
  efficiency: number;
}

export interface HourlyData {
  hour: string;
  flights: number;
  load: 'normal' | 'high' | 'critical';
}

export interface HeatmapData {
  day: string;
  hourData: { hour: string; flights: number; trucks: number; }[];
}

export { type Flight, type AircraftConfig, type StaffSchedule, type Parameter };
