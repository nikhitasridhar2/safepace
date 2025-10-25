import { 
  type User, 
  type InsertUser,
  type StudentProfile,
  type InsertStudentProfile,
  type HelperProfile,
  type InsertHelperProfile
} from "@shared/schema";
import { getDB } from "./db";
import { ObjectId } from "mongodb";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Student profile operations
  getStudentProfile(userId: string): Promise<StudentProfile | undefined>;
  createStudentProfile(profile: InsertStudentProfile): Promise<StudentProfile>;
  updateStudentProfile(userId: string, profile: Partial<InsertStudentProfile>): Promise<StudentProfile | undefined>;
  getAllStudentProfiles(): Promise<StudentProfile[]>;

  // Helper profile operations
  getHelperProfile(userId: string): Promise<HelperProfile | undefined>;
  createHelperProfile(profile: InsertHelperProfile): Promise<HelperProfile>;
  updateHelperProfile(userId: string, profile: Partial<InsertHelperProfile>): Promise<HelperProfile | undefined>;
  getAllHelperProfiles(): Promise<HelperProfile[]>;
}

export class MongoStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const db = getDB();
    const user = await db.collection("users").findOne({ _id: new ObjectId(id) });
    if (!user) return undefined;
    return { ...user, _id: user._id.toString() } as User;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const db = getDB();
    const user = await db.collection("users").findOne({ username });
    if (!user) return undefined;
    return { ...user, _id: user._id.toString() } as User;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const db = getDB();
    const result = await db.collection("users").insertOne(insertUser);
    return { ...insertUser, _id: result.insertedId.toString() } as User;
  }

  // Student profile operations
  async getStudentProfile(userId: string): Promise<StudentProfile | undefined> {
    const db = getDB();
    const profile = await db.collection("student_profiles").findOne({ userId });
    if (!profile) return undefined;
    return { ...profile, _id: profile._id.toString() } as StudentProfile;
  }

  async createStudentProfile(insertProfile: InsertStudentProfile): Promise<StudentProfile> {
    const db = getDB();
    const result = await db.collection("student_profiles").insertOne(insertProfile);
    return { ...insertProfile, _id: result.insertedId.toString() } as StudentProfile;
  }

  async updateStudentProfile(userId: string, profile: Partial<InsertStudentProfile>): Promise<StudentProfile | undefined> {
    const db = getDB();
    const result = await db.collection("student_profiles").findOneAndUpdate(
      { userId },
      { $set: profile },
      { returnDocument: "after" }
    );
    if (!result) return undefined;
    return { ...result, _id: result._id.toString() } as StudentProfile;
  }

  async getAllStudentProfiles(): Promise<StudentProfile[]> {
    const db = getDB();
    const profiles = await db.collection("student_profiles").find().toArray();
    return profiles.map(p => ({ ...p, _id: p._id.toString() })) as StudentProfile[];
  }

  // Helper profile operations
  async getHelperProfile(userId: string): Promise<HelperProfile | undefined> {
    const db = getDB();
    const profile = await db.collection("helper_profiles").findOne({ userId });
    if (!profile) return undefined;
    return { ...profile, _id: profile._id.toString() } as HelperProfile;
  }

  async createHelperProfile(insertProfile: InsertHelperProfile): Promise<HelperProfile> {
    const db = getDB();
    const result = await db.collection("helper_profiles").insertOne(insertProfile);
    return { ...insertProfile, _id: result.insertedId.toString() } as HelperProfile;
  }

  async updateHelperProfile(userId: string, profile: Partial<InsertHelperProfile>): Promise<HelperProfile | undefined> {
    const db = getDB();
    const result = await db.collection("helper_profiles").findOneAndUpdate(
      { userId },
      { $set: profile },
      { returnDocument: "after" }
    );
    if (!result) return undefined;
    return { ...result, _id: result._id.toString() } as HelperProfile;
  }

  async getAllHelperProfiles(): Promise<HelperProfile[]> {
    const db = getDB();
    const profiles = await db.collection("helper_profiles").find().toArray();
    return profiles.map(p => ({ ...p, _id: p._id.toString() })) as HelperProfile[];
  }
}

export const storage = new MongoStorage();
