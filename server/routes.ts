import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Dashboard stats
  app.get(api.dashboard.stats.path, async (req, res) => {
    const users = await storage.getUsers();
    const profiles = await storage.getProfiles();
    const classes = await storage.getClasses();
    const payments = await storage.getPayments();
    
    const students = profiles.filter(p => p.role === 'student').length;
    const teachers = profiles.filter(p => p.role === 'teacher').length;
    const totalRevenue = payments
      .filter(p => p.status === 'paid')
      .reduce((sum, p) => sum + parseFloat(p.amount), 0);
      
    res.json({
      totalStudents: students,
      totalTeachers: teachers,
      totalClasses: classes.length,
      totalRevenue: totalRevenue
    });
  });

  // Users
  app.get(api.users.list.path, async (req, res) => {
    const usersList = await storage.getUsers();
    res.json(usersList);
  });

  // Profiles
  app.get(api.profiles.list.path, async (req, res) => {
    const profilesList = await storage.getProfiles();
    res.json(profilesList);
  });

  app.get(api.profiles.get.path, async (req, res) => {
    const profile = await storage.getProfile(req.params.userId);
    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }
    res.json(profile);
  });

  app.post(api.profiles.upsert.path, async (req, res) => {
    try {
      const input = api.profiles.upsert.input.parse(req.body);
      const profile = await storage.upsertProfile(input);
      res.status(200).json(profile);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message, field: err.errors[0].path.join('.') });
      }
      res.status(500).json({ message: "Internal error" });
    }
  });

  // Subjects
  app.get(api.subjects.list.path, async (req, res) => {
    res.json(await storage.getSubjects());
  });

  app.post(api.subjects.create.path, async (req, res) => {
    try {
      const input = api.subjects.create.input.parse(req.body);
      const subject = await storage.createSubject(input);
      res.status(201).json(subject);
    } catch (err) {
      if (err instanceof z.ZodError) return res.status(400).json({ message: err.errors[0].message });
      res.status(500).json({ message: "Internal error" });
    }
  });

  app.put(api.subjects.update.path, async (req, res) => {
    try {
      const input = api.subjects.update.input.parse(req.body);
      const subject = await storage.updateSubject(Number(req.params.id), input);
      res.json(subject);
    } catch (err) {
      if (err instanceof z.ZodError) return res.status(400).json({ message: err.errors[0].message });
      res.status(404).json({ message: "Subject not found" });
    }
  });

  app.delete(api.subjects.delete.path, async (req, res) => {
    await storage.deleteSubject(Number(req.params.id));
    res.status(204).send();
  });

  // Rooms
  app.get(api.rooms.list.path, async (req, res) => {
    res.json(await storage.getRooms());
  });

  app.post(api.rooms.create.path, async (req, res) => {
    try {
      const input = api.rooms.create.input.parse(req.body);
      const room = await storage.createRoom(input);
      res.status(201).json(room);
    } catch (err) {
      if (err instanceof z.ZodError) return res.status(400).json({ message: err.errors[0].message });
      res.status(500).json({ message: "Internal error" });
    }
  });

  app.put(api.rooms.update.path, async (req, res) => {
    try {
      const input = api.rooms.update.input.parse(req.body);
      const room = await storage.updateRoom(Number(req.params.id), input);
      res.json(room);
    } catch (err) {
      if (err instanceof z.ZodError) return res.status(400).json({ message: err.errors[0].message });
      res.status(404).json({ message: "Room not found" });
    }
  });

  app.delete(api.rooms.delete.path, async (req, res) => {
    await storage.deleteRoom(Number(req.params.id));
    res.status(204).send();
  });

  // Classes
  app.get(api.classes.list.path, async (req, res) => {
    res.json(await storage.getClasses());
  });

  app.post(api.classes.create.path, async (req, res) => {
    try {
      const input = api.classes.create.input.parse(req.body);
      const cls = await storage.createClass(input);
      res.status(201).json(cls);
    } catch (err) {
      if (err instanceof z.ZodError) return res.status(400).json({ message: err.errors[0].message });
      res.status(500).json({ message: "Internal error" });
    }
  });

  app.put(api.classes.update.path, async (req, res) => {
    try {
      const input = api.classes.update.input.parse(req.body);
      const cls = await storage.updateClass(Number(req.params.id), input);
      res.json(cls);
    } catch (err) {
      if (err instanceof z.ZodError) return res.status(400).json({ message: err.errors[0].message });
      res.status(404).json({ message: "Class not found" });
    }
  });

  app.delete(api.classes.delete.path, async (req, res) => {
    await storage.deleteClass(Number(req.params.id));
    res.status(204).send();
  });

  // Enrollments
  app.get(api.enrollments.list.path, async (req, res) => {
    res.json(await storage.getEnrollments());
  });

  app.post(api.enrollments.create.path, async (req, res) => {
    try {
      const input = api.enrollments.create.input.parse(req.body);
      const enrollment = await storage.createEnrollment(input);
      res.status(201).json(enrollment);
    } catch (err) {
      if (err instanceof z.ZodError) return res.status(400).json({ message: err.errors[0].message });
      res.status(500).json({ message: "Internal error" });
    }
  });

  app.put(api.enrollments.update.path, async (req, res) => {
    try {
      const input = api.enrollments.update.input.parse(req.body);
      const enrollment = await storage.updateEnrollment(Number(req.params.id), input);
      res.json(enrollment);
    } catch (err) {
      if (err instanceof z.ZodError) return res.status(400).json({ message: err.errors[0].message });
      res.status(404).json({ message: "Enrollment not found" });
    }
  });

  app.delete(api.enrollments.delete.path, async (req, res) => {
    await storage.deleteEnrollment(Number(req.params.id));
    res.status(204).send();
  });

  // Timetables
  app.get(api.timetables.list.path, async (req, res) => {
    res.json(await storage.getTimetables());
  });

  app.post(api.timetables.create.path, async (req, res) => {
    try {
      const input = api.timetables.create.input.parse(req.body);
      const timetable = await storage.createTimetable(input);
      res.status(201).json(timetable);
    } catch (err) {
      if (err instanceof z.ZodError) return res.status(400).json({ message: err.errors[0].message });
      res.status(500).json({ message: "Internal error" });
    }
  });

  app.put(api.timetables.update.path, async (req, res) => {
    try {
      const input = api.timetables.update.input.parse(req.body);
      const timetable = await storage.updateTimetable(Number(req.params.id), input);
      res.json(timetable);
    } catch (err) {
      if (err instanceof z.ZodError) return res.status(400).json({ message: err.errors[0].message });
      res.status(404).json({ message: "Timetable not found" });
    }
  });

  app.delete(api.timetables.delete.path, async (req, res) => {
    await storage.deleteTimetable(Number(req.params.id));
    res.status(204).send();
  });

  // Grades
  app.get(api.grades.list.path, async (req, res) => {
    res.json(await storage.getGrades());
  });

  app.post(api.grades.create.path, async (req, res) => {
    try {
      const input = api.grades.create.input.parse(req.body);
      const grade = await storage.createGrade(input);
      res.status(201).json(grade);
    } catch (err) {
      if (err instanceof z.ZodError) return res.status(400).json({ message: err.errors[0].message });
      res.status(500).json({ message: "Internal error" });
    }
  });

  app.put(api.grades.update.path, async (req, res) => {
    try {
      const input = api.grades.update.input.parse(req.body);
      const grade = await storage.updateGrade(Number(req.params.id), input);
      res.json(grade);
    } catch (err) {
      if (err instanceof z.ZodError) return res.status(400).json({ message: err.errors[0].message });
      res.status(404).json({ message: "Grade not found" });
    }
  });

  app.delete(api.grades.delete.path, async (req, res) => {
    await storage.deleteGrade(Number(req.params.id));
    res.status(204).send();
  });

  // Messages
  app.get(api.messages.list.path, async (req, res) => {
    res.json(await storage.getMessages());
  });

  app.post(api.messages.create.path, async (req, res) => {
    try {
      const input = api.messages.create.input.parse(req.body);
      const message = await storage.createMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) return res.status(400).json({ message: err.errors[0].message });
      res.status(500).json({ message: "Internal error" });
    }
  });

  app.put(api.messages.update.path, async (req, res) => {
    try {
      const input = api.messages.update.input.parse(req.body);
      const message = await storage.updateMessage(Number(req.params.id), input);
      res.json(message);
    } catch (err) {
      if (err instanceof z.ZodError) return res.status(400).json({ message: err.errors[0].message });
      res.status(404).json({ message: "Message not found" });
    }
  });

  // Payments
  app.get(api.payments.list.path, async (req, res) => {
    res.json(await storage.getPayments());
  });

  app.post(api.payments.create.path, async (req, res) => {
    try {
      const input = api.payments.create.input.parse(req.body);
      const payment = await storage.createPayment(input);
      res.status(201).json(payment);
    } catch (err) {
      if (err instanceof z.ZodError) return res.status(400).json({ message: err.errors[0].message });
      res.status(500).json({ message: "Internal error" });
    }
  });

  app.put(api.payments.update.path, async (req, res) => {
    try {
      const input = api.payments.update.input.parse(req.body);
      const payment = await storage.updatePayment(Number(req.params.id), input);
      res.json(payment);
    } catch (err) {
      if (err instanceof z.ZodError) return res.status(400).json({ message: err.errors[0].message });
      res.status(404).json({ message: "Payment not found" });
    }
  });

  app.delete(api.payments.delete.path, async (req, res) => {
    await storage.deletePayment(Number(req.params.id));
    res.status(204).send();
  });

  return httpServer;
}
