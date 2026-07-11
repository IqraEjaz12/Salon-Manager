import { db } from "./db";
import {
  services,
  appointments,
  type Service,
  type InsertService,
  type Appointment,
  type InsertAppointment,
  type UpdateAppointmentRequest
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Services
  getServices(): Promise<Service[]>;
  getService(id: number): Promise<Service | undefined>;
  createService(service: InsertService): Promise<Service>;
  
  // Appointments
  getAppointments(): Promise<Appointment[]>;
  getAppointmentsByEmail(email: string): Promise<Appointment[]>;
  createAppointment(appointment: InsertAppointment): Promise<Appointment>;
  updateAppointmentStatus(id: number, status: string): Promise<Appointment | undefined>;
  cancelAppointment(id: number): Promise<Appointment | undefined>;
  rescheduleAppointment(id: number, newDate: Date): Promise<Appointment | undefined>;
}

export class DatabaseStorage implements IStorage {
  // Services
  async getServices(): Promise<Service[]> {
    return await db.select().from(services);
  }

  async getService(id: number): Promise<Service | undefined> {
    const [service] = await db.select().from(services).where(eq(services.id, id));
    return service;
  }

  async createService(insertService: InsertService): Promise<Service> {
    const [service] = await db.insert(services).values(insertService).returning();
    return service;
  }

  // Appointments
  async getAppointments(): Promise<Appointment[]> {
    return await db.select().from(appointments).orderBy(desc(appointments.date));
  }

  async getAppointmentsByEmail(email: string): Promise<Appointment[]> {
    return await db
      .select()
      .from(appointments)
      .where(eq(appointments.customerEmail, email))
      .orderBy(desc(appointments.date));
  }

  async createAppointment(insertAppointment: InsertAppointment): Promise<Appointment> {
    const [appointment] = await db.insert(appointments).values(insertAppointment).returning();
    return appointment;
  }

  async updateAppointmentStatus(id: number, status: string): Promise<Appointment | undefined> {
    const [updated] = await db
      .update(appointments)
      .set({ status })
      .where(eq(appointments.id, id))
      .returning();
    return updated;
  }

  async cancelAppointment(id: number): Promise<Appointment | undefined> {
    const [updated] = await db
      .update(appointments)
      .set({ status: 'cancelled' })
      .where(eq(appointments.id, id))
      .returning();
    return updated;
  }

  async rescheduleAppointment(id: number, newDate: Date): Promise<Appointment | undefined> {
    const [updated] = await db
      .update(appointments)
      .set({ date: newDate })
      .where(eq(appointments.id, id))
      .returning();
    return updated;
  }
}

export const storage = new DatabaseStorage();
