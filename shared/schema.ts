import { pgTable, text, serial, integer, timestamp, numeric, varchar, date, time } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const roles = ['admin', 'teacher', 'student', 'staff'] as const;

export const profiles = pgTable("profiles", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().unique(), 
  role: text("role", { enum: roles }).notNull().default('student'),
  phone: text("phone"),
  address: text("address"),
  dateOfBirth: date("date_of_birth"),
});

export const subjects = pgTable("subjects", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  code: text("code").notNull().unique(),
  description: text("description"),
});

export const rooms = pgTable("rooms", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  capacity: integer("capacity").notNull(),
  type: text("type").notNull().default('classroom'),
});

export const classes = pgTable("classes", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  gradeLevel: text("grade_level").notNull(),
  academicYear: text("academic_year").notNull(),
  teacherId: text("teacher_id"), 
});

export const enrollments = pgTable("enrollments", {
  id: serial("id").primaryKey(),
  studentId: text("student_id").notNull(), 
  classId: integer("class_id").notNull(),
  enrollmentDate: timestamp("enrollment_date").defaultNow(),
  status: text("status").notNull().default('active'),
});

export const timetables = pgTable("timetables", {
  id: serial("id").primaryKey(),
  classId: integer("class_id").notNull(),
  subjectId: integer("subject_id").notNull(),
  teacherId: text("teacher_id").notNull(), 
  roomId: integer("room_id").notNull(),
  dayOfWeek: integer("day_of_week").notNull(), 
  startTime: time("start_time").notNull(),
  endTime: time("end_time").notNull(),
});

export const grades = pgTable("grades", {
  id: serial("id").primaryKey(),
  studentId: text("student_id").notNull(), 
  subjectId: integer("subject_id").notNull(),
  classId: integer("class_id").notNull(),
  score: numeric("score").notNull(),
  maxScore: numeric("max_score").notNull(),
  gradeType: text("grade_type").notNull(), 
  date: date("date").notNull(),
  remarks: text("remarks"),
});

export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  senderId: text("sender_id").notNull(), 
  receiverId: text("receiver_id").notNull(), 
  subject: text("subject").notNull(),
  content: text("content").notNull(),
  readAt: timestamp("read_at"),
  sentAt: timestamp("sent_at").defaultNow(),
});

export const payments = pgTable("payments", {
  id: serial("id").primaryKey(),
  studentId: text("student_id").notNull(), 
  amount: numeric("amount").notNull(),
  status: text("status").notNull().default('pending'), 
  dueDate: date("due_date").notNull(),
  paymentDate: date("payment_date"),
  description: text("description").notNull(),
});

export const insertProfileSchema = createInsertSchema(profiles).omit({ id: true });
export const insertSubjectSchema = createInsertSchema(subjects).omit({ id: true });
export const insertRoomSchema = createInsertSchema(rooms).omit({ id: true });
export const insertClassSchema = createInsertSchema(classes).omit({ id: true });
export const insertEnrollmentSchema = createInsertSchema(enrollments).omit({ id: true, enrollmentDate: true });
export const insertTimetableSchema = createInsertSchema(timetables).omit({ id: true });
export const insertGradeSchema = createInsertSchema(grades).omit({ id: true });
export const insertMessageSchema = createInsertSchema(messages).omit({ id: true, readAt: true, sentAt: true });
export const insertPaymentSchema = createInsertSchema(payments).omit({ id: true });

export type Profile = typeof profiles.$inferSelect;
export type Subject = typeof subjects.$inferSelect;
export type Room = typeof rooms.$inferSelect;
export type Class = typeof classes.$inferSelect;
export type Enrollment = typeof enrollments.$inferSelect;
export type Timetable = typeof timetables.$inferSelect;
export type Grade = typeof grades.$inferSelect;
export type Message = typeof messages.$inferSelect;
export type Payment = typeof payments.$inferSelect;
