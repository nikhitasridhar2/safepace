import { z } from "zod";

// User schema for authentication
export const userSchema = z.object({
  _id: z.string(),
  username: z.string(),
  password: z.string(),
  userType: z.enum(["student", "helper"]),
  university: z.string(),
});

export const insertUserSchema = userSchema.omit({ _id: true });

export type User = z.infer<typeof userSchema>;
export type InsertUser = z.infer<typeof insertUserSchema>;

// Student profile schema
export const studentProfileSchema = z.object({
  _id: z.string(),
  userId: z.string(),
  name: z.string(),
  major: z.string(),
  year: z.string(),
  subjects: z.array(z.string()),
  availability: z.record(z.string(), z.array(z.string())), // { day: [times] }
  bio: z.string().optional(),
});

export const insertStudentProfileSchema = studentProfileSchema.omit({ _id: true });

export type StudentProfile = z.infer<typeof studentProfileSchema>;
export type InsertStudentProfile = z.infer<typeof insertStudentProfileSchema>;

// Helper profile schema
export const helperProfileSchema = z.object({
  _id: z.string(),
  userId: z.string(),
  name: z.string(),
  major: z.string(),
  year: z.string(),
  subjects: z.array(z.string()),
  availability: z.record(z.string(), z.array(z.string())), // { day: [times] }
  bio: z.string().optional(),
});

export const insertHelperProfileSchema = helperProfileSchema.omit({ _id: true });

export type HelperProfile = z.infer<typeof helperProfileSchema>;
export type InsertHelperProfile = z.infer<typeof insertHelperProfileSchema>;
