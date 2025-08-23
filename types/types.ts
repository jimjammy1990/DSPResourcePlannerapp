export interface Flight {
  id: string;
  airport: string;
  airline: string;
  departureDate: string; // e.g., "2025-08-22"
  departureTime: string; // e.g., "14:30"
  aircraftType: string;
  terminal: string;
  flightNumber: string;
  isNewCustomer?: boolean;
}

export interface TruckConfig {
  aircraftType: string;
  trucksNeeded: number;
  staffNeeded: number;
}