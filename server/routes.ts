import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertFlightSchema, insertAircraftConfigSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Flights
  app.get("/api/flights", async (req, res) => {
    try {
      const { region, airport, airlines } = req.query;
      const airlineArray = airlines ? (airlines as string).split(',') : undefined;
      
      const flights = await storage.getFlightsByFilters(
        region as string, 
        airport as string, 
        airlineArray
      );
      res.json(flights);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch flights" });
    }
  });

  app.post("/api/flights", async (req, res) => {
    try {
      const validatedData = insertFlightSchema.parse(req.body);
      const flight = await storage.createFlight(validatedData);
      res.status(201).json(flight);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid flight data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create flight" });
      }
    }
  });

  app.delete("/api/flights/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteFlight(id);
      if (deleted) {
        res.status(204).send();
      } else {
        res.status(404).json({ message: "Flight not found" });
      }
    } catch (error) {
      res.status(500).json({ message: "Failed to delete flight" });
    }
  });

  // Aircraft Configurations
  app.get("/api/aircraft-configs", async (req, res) => {
    try {
      const configs = await storage.getAircraftConfigs();
      res.json(configs);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch aircraft configurations" });
    }
  });

  app.post("/api/aircraft-configs", async (req, res) => {
    try {
      const validatedData = insertAircraftConfigSchema.parse(req.body);
      const config = await storage.createOrUpdateAircraftConfig(validatedData);
      res.json(config);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid aircraft config data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to update aircraft configuration" });
      }
    }
  });

  // Staff Schedules
  app.get("/api/staff-schedules", async (req, res) => {
    try {
      const schedules = await storage.getStaffSchedules();
      res.json(schedules);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch staff schedules" });
    }
  });

  app.patch("/api/staff-schedules/:shift", async (req, res) => {
    try {
      const { shift } = req.params;
      const { deicingCrew, supervisors } = req.body;
      
      if (typeof deicingCrew !== 'number' || typeof supervisors !== 'number') {
        return res.status(400).json({ message: "deicingCrew and supervisors must be numbers" });
      }
      
      const schedule = await storage.updateStaffSchedule(shift, deicingCrew, supervisors);
      res.json(schedule);
    } catch (error) {
      res.status(500).json({ message: "Failed to update staff schedule" });
    }
  });

  // Parameters
  app.get("/api/parameters", async (req, res) => {
    try {
      const parameters = await storage.getParameters();
      res.json(parameters);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch parameters" });
    }
  });

  app.patch("/api/parameters/:name", async (req, res) => {
    try {
      const { name } = req.params;
      const { currentMin, currentMax } = req.body;
      
      if (typeof currentMin !== 'number' || typeof currentMax !== 'number') {
        return res.status(400).json({ message: "currentMin and currentMax must be numbers" });
      }
      
      const parameter = await storage.updateParameter(name, currentMin, currentMax);
      res.json(parameter);
    } catch (error) {
      res.status(500).json({ message: "Failed to update parameter" });
    }
  });

  // Export functionality
  app.get("/api/export/:format", async (req, res) => {
    try {
      const { format } = req.params;
      const flights = await storage.getFlights();
      
      if (format === 'csv') {
        const csv = flights.map(f => 
          `${f.flightNumber},${f.date},${f.departureTime},${f.aircraftType},${f.airline},${f.airport}`
        ).join('\n');
        
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', 'attachment; filename="flights.csv"');
        res.send(`Flight Number,Date,Departure Time,Aircraft Type,Airline,Airport\n${csv}`);
      } else {
        res.status(400).json({ message: "Unsupported export format" });
      }
    } catch (error) {
      res.status(500).json({ message: "Failed to export data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
