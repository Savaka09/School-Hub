import { db } from "./db";
import { eq } from "drizzle-orm";
import {
  profiles, subjects, rooms, classes, enrollments,
  timetables, grades, messages, payments,
  type Profile, type Subject, type Room, type Class, type Enrollment,
  type Timetable, type Grade, type Message, type Payment,
  type InsertProfile, type InsertSubject, type InsertRoom, type InsertClass,
  type InsertEnrollment, type InsertTimetable, type InsertGrade, type InsertMessage, type InsertPayment
} from "@shared/schema";
import { users } from "@shared/models/auth";

export interface IStorage {
  // Users
  getUsers(): Promise<any[]>;
  
  // Profiles
  getProfile(userId: string): Promise<Profile | undefined>;
  upsertProfile(profile: InsertProfile): Promise<Profile>;
  getProfiles(): Promise<Profile[]>;
  
  // Subjects
  getSubjects(): Promise<Subject[]>;
  createSubject(subject: InsertSubject): Promise<Subject>;
  updateSubject(id: number, subject: Partial<InsertSubject>): Promise<Subject>;
  deleteSubject(id: number): Promise<void>;
  
  // Rooms
  getRooms(): Promise<Room[]>;
  createRoom(room: InsertRoom): Promise<Room>;
  updateRoom(id: number, room: Partial<InsertRoom>): Promise<Room>;
  deleteRoom(id: number): Promise<void>;
  
  // Classes
  getClasses(): Promise<Class[]>;
  createClass(classData: InsertClass): Promise<Class>;
  updateClass(id: number, classData: Partial<InsertClass>): Promise<Class>;
  deleteClass(id: number): Promise<void>;
  
  // Enrollments
  getEnrollments(): Promise<Enrollment[]>;
  createEnrollment(enrollment: InsertEnrollment): Promise<Enrollment>;
  updateEnrollment(id: number, enrollment: Partial<InsertEnrollment>): Promise<Enrollment>;
  deleteEnrollment(id: number): Promise<void>;
  
  // Timetables
  getTimetables(): Promise<Timetable[]>;
  createTimetable(timetable: InsertTimetable): Promise<Timetable>;
  updateTimetable(id: number, timetable: Partial<InsertTimetable>): Promise<Timetable>;
  deleteTimetable(id: number): Promise<void>;
  
  // Grades
  getGrades(): Promise<Grade[]>;
  createGrade(grade: InsertGrade): Promise<Grade>;
  updateGrade(id: number, grade: Partial<InsertGrade>): Promise<Grade>;
  deleteGrade(id: number): Promise<void>;
  
  // Messages
  getMessages(): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;
  updateMessage(id: number, message: Partial<InsertMessage>): Promise<Message>;
  
  // Payments
  getPayments(): Promise<Payment[]>;
  createPayment(payment: InsertPayment): Promise<Payment>;
  updatePayment(id: number, payment: Partial<InsertPayment>): Promise<Payment>;
  deletePayment(id: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUsers(): Promise<any[]> {
    return await db.select().from(users);
  }

  async getProfile(userId: string): Promise<Profile | undefined> {
    const [profile] = await db.select().from(profiles).where(eq(profiles.userId, userId));
    return profile;
  }

  async upsertProfile(profile: InsertProfile): Promise<Profile> {
    const [existing] = await db.select().from(profiles).where(eq(profiles.userId, profile.userId));
    if (existing) {
      const [updated] = await db.update(profiles)
        .set(profile)
        .where(eq(profiles.userId, profile.userId))
        .returning();
      return updated;
    } else {
      const [created] = await db.insert(profiles).values(profile).returning();
      return created;
    }
  }

  async getProfiles(): Promise<Profile[]> {
    return await db.select().from(profiles);
  }

  async getSubjects(): Promise<Subject[]> {
    return await db.select().from(subjects);
  }

  async createSubject(subject: InsertSubject): Promise<Subject> {
    const [created] = await db.insert(subjects).values(subject).returning();
    return created;
  }

  async updateSubject(id: number, updates: Partial<InsertSubject>): Promise<Subject> {
    const [updated] = await db.update(subjects).set(updates).where(eq(subjects.id, id)).returning();
    return updated;
  }

  async deleteSubject(id: number): Promise<void> {
    await db.delete(subjects).where(eq(subjects.id, id));
  }

  async getRooms(): Promise<Room[]> {
    return await db.select().from(rooms);
  }

  async createRoom(room: InsertRoom): Promise<Room> {
    const [created] = await db.insert(rooms).values(room).returning();
    return created;
  }

  async updateRoom(id: number, updates: Partial<InsertRoom>): Promise<Room> {
    const [updated] = await db.update(rooms).set(updates).where(eq(rooms.id, id)).returning();
    return updated;
  }

  async deleteRoom(id: number): Promise<void> {
    await db.delete(rooms).where(eq(rooms.id, id));
  }

  async getClasses(): Promise<Class[]> {
    return await db.select().from(classes);
  }

  async createClass(classData: InsertClass): Promise<Class> {
    const [created] = await db.insert(classes).values(classData).returning();
    return created;
  }

  async updateClass(id: number, updates: Partial<InsertClass>): Promise<Class> {
    const [updated] = await db.update(classes).set(updates).where(eq(classes.id, id)).returning();
    return updated;
  }

  async deleteClass(id: number): Promise<void> {
    await db.delete(classes).where(eq(classes.id, id));
  }

  async getEnrollments(): Promise<Enrollment[]> {
    return await db.select().from(enrollments);
  }

  async createEnrollment(enrollment: InsertEnrollment): Promise<Enrollment> {
    const [created] = await db.insert(enrollments).values(enrollment).returning();
    return created;
  }

  async updateEnrollment(id: number, updates: Partial<InsertEnrollment>): Promise<Enrollment> {
    const [updated] = await db.update(enrollments).set(updates).where(eq(enrollments.id, id)).returning();
    return updated;
  }

  async deleteEnrollment(id: number): Promise<void> {
    await db.delete(enrollments).where(eq(enrollments.id, id));
  }

  async getTimetables(): Promise<Timetable[]> {
    return await db.select().from(timetables);
  }

  async createTimetable(timetable: InsertTimetable): Promise<Timetable> {
    const [created] = await db.insert(timetables).values(timetable).returning();
    return created;
  }

  async updateTimetable(id: number, updates: Partial<InsertTimetable>): Promise<Timetable> {
    const [updated] = await db.update(timetables).set(updates).where(eq(timetables.id, id)).returning();
    return updated;
  }

  async deleteTimetable(id: number): Promise<void> {
    await db.delete(timetables).where(eq(timetables.id, id));
  }

  async getGrades(): Promise<Grade[]> {
    return await db.select().from(grades);
  }

  async createGrade(grade: InsertGrade): Promise<Grade> {
    const [created] = await db.insert(grades).values(grade).returning();
    return created;
  }

  async updateGrade(id: number, updates: Partial<InsertGrade>): Promise<Grade> {
    const [updated] = await db.update(grades).set(updates).where(eq(grades.id, id)).returning();
    return updated;
  }

  async deleteGrade(id: number): Promise<void> {
    await db.delete(grades).where(eq(grades.id, id));
  }

  async getMessages(): Promise<Message[]> {
    return await db.select().from(messages);
  }

  async createMessage(message: InsertMessage): Promise<Message> {
    const [created] = await db.insert(messages).values(message).returning();
    return created;
  }

  async updateMessage(id: number, updates: Partial<InsertMessage>): Promise<Message> {
    const [updated] = await db.update(messages).set(updates).where(eq(messages.id, id)).returning();
    return updated;
  }

  async getPayments(): Promise<Payment[]> {
    return await db.select().from(payments);
  }

  async createPayment(payment: InsertPayment): Promise<Payment> {
    const [created] = await db.insert(payments).values(payment).returning();
    return created;
  }

  async updatePayment(id: number, updates: Partial<InsertPayment>): Promise<Payment> {
    const [updated] = await db.update(payments).set(updates).where(eq(payments.id, id)).returning();
    return updated;
  }

  async deletePayment(id: number): Promise<void> {
    await db.delete(payments).where(eq(payments.id, id));
  }
}

export const storage = new DatabaseStorage();
