import { HourlyData, HeatmapData, KPIData } from './types';

export const mockKPIData: KPIData = {
  todayFlights: 47,
  trucksNeeded: 8,
  peakHour: "14:00",
  peakHourAircraft: 23,
  efficiency: 94
};

export const mockHourlyData: HourlyData[] = [
  { hour: "06", flights: 2, load: 'normal' },
  { hour: "07", flights: 3, load: 'normal' },
  { hour: "08", flights: 5, load: 'normal' },
  { hour: "09", flights: 7, load: 'normal' },
  { hour: "10", flights: 12, load: 'high' },
  { hour: "11", flights: 9, load: 'normal' },
  { hour: "12", flights: 8, load: 'normal' },
  { hour: "13", flights: 15, load: 'critical' },
  { hour: "14", flights: 23, load: 'critical' },
  { hour: "15", flights: 11, load: 'normal' },
  { hour: "16", flights: 7, load: 'normal' },
  { hour: "17", flights: 4, load: 'normal' }
];

export const mockHeatmapData: HeatmapData[] = [
  {
    day: "Mon",
    hourData: [
      { hour: "06", flights: 2, trucks: 3 },
      { hour: "07", flights: 3, trucks: 4 },
      { hour: "08", flights: 5, trucks: 4 },
      { hour: "09", flights: 6, trucks: 5 },
      { hour: "10", flights: 8, trucks: 5 },
      { hour: "11", flights: 6, trucks: 5 },
      { hour: "12", flights: 5, trucks: 4 },
      { hour: "13", flights: 9, trucks: 5 },
      { hour: "14", flights: 7, trucks: 5 },
      { hour: "15", flights: 4, trucks: 4 },
      { hour: "16", flights: 3, trucks: 3 },
      { hour: "17", flights: 2, trucks: 3 }
    ]
  },
  {
    day: "Tue",
    hourData: [
      { hour: "06", flights: 1, trucks: 3 },
      { hour: "07", flights: 3, trucks: 4 },
      { hour: "08", flights: 4, trucks: 4 },
      { hour: "09", flights: 6, trucks: 5 },
      { hour: "10", flights: 7, trucks: 5 },
      { hour: "11", flights: 5, trucks: 5 },
      { hour: "12", flights: 4, trucks: 4 },
      { hour: "13", flights: 8, trucks: 5 },
      { hour: "14", flights: 6, trucks: 5 },
      { hour: "15", flights: 4, trucks: 4 },
      { hour: "16", flights: 3, trucks: 4 },
      { hour: "17", flights: 2, trucks: 3 }
    ]
  }
];

export const regions = ["UK", "US", "Canada"];

export const airportsByRegion: Record<string, string[]> = {
  "UK": ["London Heathrow (LHR)", "London Gatwick (LGW)", "Manchester (MAN)", "Birmingham (BHX)"],
  "US": ["New York JFK (JFK)", "Los Angeles (LAX)", "Chicago O'Hare (ORD)", "Miami (MIA)"],
  "Canada": ["Toronto Pearson (YYZ)", "Vancouver (YVR)", "Montreal (YUL)", "Calgary (YYC)"]
};

export const airlinesByAirport: Record<string, string[]> = {
  "London Heathrow (LHR)": ["British Airways", "Virgin Atlantic", "Lufthansa", "Emirates", "Air France"],
  "London Gatwick (LGW)": ["EasyJet", "British Airways", "TUI Airways", "Norwegian"],
  "Manchester (MAN)": ["Ryanair", "Jet2", "TUI Airways", "easyJet"],
  "New York JFK (JFK)": ["Delta", "American Airlines", "JetBlue", "British Airways"],
  "Los Angeles (LAX)": ["United", "American Airlines", "Delta", "Southwest"],
  "Toronto Pearson (YYZ)": ["Air Canada", "WestJet", "Porter Airlines"]
};

export const aircraftTypes = ["A320", "A380", "B737", "B777"];
