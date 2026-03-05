import { db } from "./db";
import { profiles, subjects, rooms, classes, enrollments, timetables, roles } from "@shared/schema";

export async function seedDatabase() {
  try {
    const existingSubjects = await db.select().from(subjects).limit(1);
    
    if (existingSubjects.length === 0) {
      console.log("Seeding database with initial academic data...");
      
      const seededSubjects = await db.insert(subjects).values([
        { name: "Mathematics", code: "MATH101", description: "Algebra and Geometry" },
        { name: "Science", code: "SCI101", description: "Basic Physics and Chemistry" },
        { name: "History", code: "HIST101", description: "World History" },
        { name: "English", code: "ENG101", description: "English Literature" }
      ]).returning();
      
      const seededRooms = await db.insert(rooms).values([
        { name: "Room 101", capacity: 30, type: "classroom" },
        { name: "Room 102", capacity: 30, type: "classroom" },
        { name: "Science Lab", capacity: 25, type: "laboratory" },
        { name: "Library", capacity: 50, type: "library" }
      ]).returning();
      
      const seededClasses = await db.insert(classes).values([
        { name: "Grade 10A", gradeLevel: "10", academicYear: "2024-2025" },
        { name: "Grade 10B", gradeLevel: "10", academicYear: "2024-2025" },
        { name: "Grade 11A", gradeLevel: "11", academicYear: "2024-2025" }
      ]).returning();
      
      console.log("Database seeded successfully!");
    }
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}

