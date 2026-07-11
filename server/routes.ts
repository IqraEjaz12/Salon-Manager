import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Services Endpoints
  app.get(api.services.list.path, async (req, res) => {
    const services = await storage.getServices();
    res.json(services);
  });

  app.get(api.services.get.path, async (req, res) => {
    const service = await storage.getService(Number(req.params.id));
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }
    res.json(service);
  });

  // Appointments Endpoints
  app.post(api.appointments.create.path, async (req, res) => {
    try {
      // Handle Zod coercion for dates/numbers if coming from form
      const input = api.appointments.create.input.parse({
        ...req.body,
        serviceId: Number(req.body.serviceId),
        date: new Date(req.body.date),
      });
      
      const appointment = await storage.createAppointment(input);
      res.status(201).json(appointment);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.get(api.appointments.list.path, async (req, res) => {
    // In a real app, this should be protected by auth
    const appointments = await storage.getAppointments();
    res.json(appointments);
  });

  app.get('/api/appointments/by-email', async (req, res) => {
    const email = req.query.email as string;
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }
    try {
      const appointments = await storage.getAppointmentsByEmail(email);
      res.json(appointments);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch appointments" });
    }
  });

  app.patch(api.appointments.updateStatus.path, async (req, res) => {
    const { status } = req.body;
    const updated = await storage.updateAppointmentStatus(Number(req.params.id), status);
    if (!updated) {
      return res.status(404).json({ message: "Appointment not found" });
    }
    res.json(updated);
  });

  app.patch('/api/appointments/:id/cancel', async (req, res) => {
    const updated = await storage.cancelAppointment(Number(req.params.id));
    if (!updated) {
      return res.status(404).json({ message: "Appointment not found" });
    }
    res.json(updated);
  });

  app.patch('/api/appointments/:id/reschedule', async (req, res) => {
    try {
      const { date } = req.body;
      if (!date) {
        return res.status(400).json({ message: "Date is required" });
      }
      const newDate = new Date(date);
      const updated = await storage.rescheduleAppointment(Number(req.params.id), newDate);
      if (!updated) {
        return res.status(404).json({ message: "Appointment not found" });
      }
      res.json(updated);
    } catch (err) {
      res.status(400).json({ message: "Invalid date format" });
    }
  });

  // Seed Data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingServices = await storage.getServices();
  if (existingServices.length === 0) {
    console.log("Seeding database with initial services...");
    
    await storage.createService({
      name: "Classic Manicure",
      description: "Nail shaping, cuticle care, and polish application.",
      price: 3500, // $35.00
      duration: 45,
      category: "Nails",
      imageUrl: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800",
    });

    await storage.createService({
      name: "Gel Pedicure",
      description: "Long-lasting gel polish with relaxing foot massage.",
      price: 5500, // $55.00
      duration: 60,
      category: "Nails",
      imageUrl: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800",
    });

    await storage.createService({
      name: "Rejuvenating Facial",
      description: "Deep cleansing and hydration for glowing skin.",
      price: 8500, // $85.00
      duration: 60,
      category: "Facial",
      imageUrl: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800",
    });

    await storage.createService({
      name: "Full Body Massage",
      description: "Relaxing Swedish massage to relieve tension.",
      price: 9500, // $95.00
      duration: 60,
      category: "Massage",
      imageUrl: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
    });
    
    await storage.createService({
      name: "Haircut & Style",
      description: "Professional cut and blowout styling.",
      price: 6500, // $65.00
      duration: 45,
      category: "Hair",
      imageUrl: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800",
    });
    
    console.log("Database seeded!");
  }
}
