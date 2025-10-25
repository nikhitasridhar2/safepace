import { 
  type User, 
  type InsertUser,
  type StudentProfile,
  type InsertStudentProfile,
  type HelperProfile,
  type InsertHelperProfile,
  users,
  studentProfiles,
  helperProfiles,
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Student profile operations
  getStudentProfile(userId: number): Promise<StudentProfile | undefined>;
  createStudentProfile(profile: InsertStudentProfile): Promise<StudentProfile>;
  updateStudentProfile(userId: number, profile: Partial<InsertStudentProfile>): Promise<StudentProfile | undefined>;
  getAllStudentProfiles(): Promise<StudentProfile[]>;

  // Helper profile operations
  getHelperProfile(userId: number): Promise<HelperProfile | undefined>;
  createHelperProfile(profile: InsertHelperProfile): Promise<HelperProfile>;
  updateHelperProfile(userId: number, profile: Partial<InsertHelperProfile>): Promise<HelperProfile | undefined>;
  getAllHelperProfiles(): Promise<HelperProfile[]>;
}

export class PostgresStorage implements IStorage {
  // User operations
  async getUser(id: number): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  // Student profile operations
  async getStudentProfile(userId: number): Promise<StudentProfile | undefined> {
    const result = await db.select().from(studentProfiles).where(eq(studentProfiles.userId, userId));
    return result[0];
  }

  async createStudentProfile(insertProfile: InsertStudentProfile): Promise<StudentProfile> {
    const result = await db.insert(studentProfiles).values(insertProfile).returning();
    return result[0];
  }

  async updateStudentProfile(userId: number, profile: Partial<InsertStudentProfile>): Promise<StudentProfile | undefined> {
    const result = await db
      .update(studentProfiles)
      .set(profile)
      .where(eq(studentProfiles.userId, userId))
      .returning();
    return result[0];
  }

  async getAllStudentProfiles(): Promise<StudentProfile[]> {
    return await db.select().from(studentProfiles);
  }

  // Helper profile operations
  async getHelperProfile(userId: number): Promise<HelperProfile | undefined> {
    const result = await db.select().from(helperProfiles).where(eq(helperProfiles.userId, userId));
    return result[0];
  }

  async createHelperProfile(insertProfile: InsertHelperProfile): Promise<HelperProfile> {
    const result = await db.insert(helperProfiles).values(insertProfile).returning();
    return result[0];
  }

  async updateHelperProfile(userId: number, profile: Partial<InsertHelperProfile>): Promise<HelperProfile | undefined> {
    const result = await db
      .update(helperProfiles)
      .set(profile)
      .where(eq(helperProfiles.userId, userId))
      .returning();
    return result[0];
  }

  async getAllHelperProfiles(): Promise<HelperProfile[]> {
    return await db.select().from(helperProfiles);
  }
}

export const storage = new PostgresStorage();
