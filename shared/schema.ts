import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, jsonb, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const flights = pgTable("flights", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  flightNumber: text("flight_number").notNull(),
  date: timestamp("date").notNull(),
  departureTime: text("departure_time").notNull(),
  aircraftType: text("aircraft_type").notNull(),
  terminal: text("terminal").notNull(),
  airline: text("airline").notNull(),
  airport: text("airport").notNull(),
  region: text("region").notNull(),
  isNewCustomer: boolean("is_new_customer").default(false),
  createdAt: timestamp("created_at").default(sql`now()`),
});

export const aircraftConfigs = pgTable("aircraft_configs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  aircraftType: text("aircraft_type").notNull().unique(),
  trucksRequired: integer("trucks_required").notNull(),
  staffRequired: integer("staff_required").notNull(),
});

export const staffSchedules = pgTable("staff_schedules", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  shift: text("shift").notNull(), // 'morning', 'afternoon', 'night'
  deicingCrew: integer("deicing_crew").notNull(),
  supervisors: integer("supervisors").notNull(),
});

export const parameters = pgTable("parameters", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  minValue: integer("min_value").notNull(),
  maxValue: integer("max_value").notNull(),
  currentMin: integer("current_min").notNull(),
  currentMax: integer("current_max").notNull(),
});

export const insertFlightSchema = createInsertSchema(flights).omit({
  id: true,
  createdAt: true,
});

export const insertAircraftConfigSchema = createInsertSchema(aircraftConfigs).omit({
  id: true,
});

export const insertStaffScheduleSchema = createInsertSchema(staffSchedules).omit({
  id: true,
});

export const insertParameterSchema = createInsertSchema(parameters).omit({
  id: true,
});

export type InsertFlight = z.infer<typeof insertFlightSchema>;
export type Flight = typeof flights.$inferSelect;

export type InsertAircraftConfig = z.infer<typeof insertAircraftConfigSchema>;
export type AircraftConfig = typeof aircraftConfigs.$inferSelect;

export type InsertStaffSchedule = z.infer<typeof insertStaffScheduleSchema>;
export type StaffSchedule = typeof staffSchedules.$inferSelect;

export type InsertParameter = z.infer<typeof insertParameterSchema>;
export type Parameter = typeof parameters.$inferSelect;

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});
