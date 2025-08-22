import { 
  type User, 
  type InsertUser, 
  type Flight, 
  type InsertFlight,
  type AircraftConfig,
  type InsertAircraftConfig,
  type StaffSchedule,
  type InsertStaffSchedule,
  type Parameter,
  type InsertParameter
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Flights
  getFlights(): Promise<Flight[]>;
  getFlightsByFilters(region?: string, airport?: string, airlines?: string[]): Promise<Flight[]>;
  createFlight(flight: InsertFlight): Promise<Flight>;
  deleteFlight(id: string): Promise<boolean>;
  
  // Aircraft Configs
  getAircraftConfigs(): Promise<AircraftConfig[]>;
  createOrUpdateAircraftConfig(config: InsertAircraftConfig): Promise<AircraftConfig>;
  
  // Staff Schedules
  getStaffSchedules(): Promise<StaffSchedule[]>;
  updateStaffSchedule(shift: string, deicingCrew: number, supervisors: number): Promise<StaffSchedule>;
  
  // Parameters
  getParameters(): Promise<Parameter[]>;
  updateParameter(name: string, currentMin: number, currentMax: number): Promise<Parameter>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private flights: Map<string, Flight>;
  private aircraftConfigs: Map<string, AircraftConfig>;
  private staffSchedules: Map<string, StaffSchedule>;
  private parameters: Map<string, Parameter>;

  constructor() {
    this.users = new Map();
    this.flights = new Map();
    this.aircraftConfigs = new Map();
    this.staffSchedules = new Map();
    this.parameters = new Map();
    
    this.initializeDefaultData();
  }

  private initializeDefaultData() {
    // Initialize aircraft configs
    const aircraftTypes = [
      { aircraftType: "A320", trucksRequired: 2, staffRequired: 4 },
      { aircraftType: "A380", trucksRequired: 4, staffRequired: 8 },
      { aircraftType: "B737", trucksRequired: 2, staffRequired: 4 },
      { aircraftType: "B777", trucksRequired: 3, staffRequired: 6 }
    ];

    aircraftTypes.forEach(config => {
      const id = randomUUID();
      this.aircraftConfigs.set(id, { ...config, id });
    });

    // Initialize staff schedules
    const shifts = [
      { shift: "morning", deicingCrew: 12, supervisors: 3 },
      { shift: "afternoon", deicingCrew: 15, supervisors: 4 },
      { shift: "night", deicingCrew: 6, supervisors: 2 }
    ];

    shifts.forEach(schedule => {
      const id = randomUUID();
      this.staffSchedules.set(id, { ...schedule, id });
    });

    // Initialize parameters
    const params = [
      { name: "daily_flights", minValue: 0, maxValue: 200, currentMin: 15, currentMax: 85 },
      { name: "truck_capacity", minValue: 1, maxValue: 30, currentMin: 3, currentMax: 12 }
    ];

    params.forEach(param => {
      const id = randomUUID();
      this.parameters.set(id, { ...param, id });
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getFlights(): Promise<Flight[]> {
    return Array.from(this.flights.values());
  }

  async getFlightsByFilters(region?: string, airport?: string, airlines?: string[]): Promise<Flight[]> {
    let flights = Array.from(this.flights.values());
    
    if (region) {
      flights = flights.filter(f => f.region === region);
    }
    
    if (airport) {
      flights = flights.filter(f => f.airport === airport);
    }
    
    if (airlines && airlines.length > 0) {
      flights = flights.filter(f => airlines.includes(f.airline));
    }
    
    return flights;
  }

  async createFlight(flight: InsertFlight): Promise<Flight> {
    const id = randomUUID();
    const newFlight: Flight = { 
      ...flight, 
      id, 
      createdAt: new Date() 
    };
    this.flights.set(id, newFlight);
    return newFlight;
  }

  async deleteFlight(id: string): Promise<boolean> {
    return this.flights.delete(id);
  }

  async getAircraftConfigs(): Promise<AircraftConfig[]> {
    return Array.from(this.aircraftConfigs.values());
  }

  async createOrUpdateAircraftConfig(config: InsertAircraftConfig): Promise<AircraftConfig> {
    const existing = Array.from(this.aircraftConfigs.values())
      .find(c => c.aircraftType === config.aircraftType);
    
    if (existing) {
      const updated = { ...existing, ...config };
      this.aircraftConfigs.set(existing.id, updated);
      return updated;
    } else {
      const id = randomUUID();
      const newConfig: AircraftConfig = { ...config, id };
      this.aircraftConfigs.set(id, newConfig);
      return newConfig;
    }
  }

  async getStaffSchedules(): Promise<StaffSchedule[]> {
    return Array.from(this.staffSchedules.values());
  }

  async updateStaffSchedule(shift: string, deicingCrew: number, supervisors: number): Promise<StaffSchedule> {
    const existing = Array.from(this.staffSchedules.values())
      .find(s => s.shift === shift);
    
    if (existing) {
      const updated = { ...existing, deicingCrew, supervisors };
      this.staffSchedules.set(existing.id, updated);
      return updated;
    } else {
      const id = randomUUID();
      const newSchedule: StaffSchedule = { id, shift, deicingCrew, supervisors };
      this.staffSchedules.set(id, newSchedule);
      return newSchedule;
    }
  }

  async getParameters(): Promise<Parameter[]> {
    return Array.from(this.parameters.values());
  }

  async updateParameter(name: string, currentMin: number, currentMax: number): Promise<Parameter> {
    const existing = Array.from(this.parameters.values())
      .find(p => p.name === name);
    
    if (existing) {
      const updated = { ...existing, currentMin, currentMax };
      this.parameters.set(existing.id, updated);
      return updated;
    }
    
    throw new Error(`Parameter ${name} not found`);
  }
}

export const storage = new MemStorage();
