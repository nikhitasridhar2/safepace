import { sql } from "drizzle-orm";
import { pgTable, text, varchar, serial, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  userType: text("user_type").notNull(), // 'student' or 'helper'
  university: text("university").notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
});

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

// Student profiles table
export const studentProfiles = pgTable("student_profiles", {
  id: serial("id").primaryKey(),
  userId: serial("user_id").notNull().references(() => users.id),
  name: text("name").notNull(),
  major: text("major").notNull(),
  year: text("year").notNull(),
  subjects: text("subjects").array().notNull(),
  availability: jsonb("availability").notNull(), // { day: [times] }
  bio: text("bio"),
});

export const insertStudentProfileSchema = createInsertSchema(studentProfiles).omit({
  id: true,
});

export type StudentProfile = typeof studentProfiles.$inferSelect;
export type InsertStudentProfile = z.infer<typeof insertStudentProfileSchema>;

// Helper profiles table
export const helperProfiles = pgTable("helper_profiles", {
  id: serial("id").primaryKey(),
  userId: serial("user_id").notNull().references(() => users.id),
  name: text("name").notNull(),
  major: text("major").notNull(),
  year: text("year").notNull(),
  subjects: text("subjects").array().notNull(),
  availability: jsonb("availability").notNull(), // { day: [times] }
  bio: text("bio"),
});

export const insertHelperProfileSchema = createInsertSchema(helperProfiles).omit({
  id: true,
});

export type HelperProfile = typeof helperProfiles.$inferSelect;
export type InsertHelperProfile = z.infer<typeof insertHelperProfileSchema>;
