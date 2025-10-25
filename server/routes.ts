import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertStudentProfileSchema, insertHelperProfileSchema } from "@shared/schema";
import { z } from "zod";
import bcrypt from "bcrypt";
import { compareSubjects } from "./gemini";

export async function registerRoutes(app: Express): Promise<Server> {
  // User login
  app.post("/api/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ message: "Username and password are required" });
      }

      // Get user by username
      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ message: "Invalid username or password" });
      }

      // Verify password
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({ message: "Invalid username or password" });
      }

      // Remove password from response
      const { password: _, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword, message: "Login successful" });
    } catch (error) {
      res.status(500).json({ message: "Login failed" });
    }
  });

  // User registration
  app.post("/api/register", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if username already exists
      const existingUser = await storage.getUserByUsername(userData.username);
      if (existingUser) {
        return res.status(400).json({ message: "Username already exists" });
      }
      
      // Hash password before storing
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      const userWithHashedPassword = { ...userData, password: hashedPassword };
      
      const user = await storage.createUser(userWithHashedPassword);
      
      // Remove password from response for security
      const { password, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword, message: "User registered successfully" });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Registration failed" });
    }
  });

  // Create student profile
  app.post("/api/profiles/student", async (req, res) => {
    try {
      const profileData = insertStudentProfileSchema.parse(req.body);
      
      // Check if profile already exists
      const existing = await storage.getStudentProfile(profileData.userId);
      if (existing) {
        const updated = await storage.updateStudentProfile(profileData.userId, profileData);
        return res.json({ profile: updated, message: "Profile updated successfully" });
      }
      
      const profile = await storage.createStudentProfile(profileData);
      res.json({ profile, message: "Profile created successfully" });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Profile creation failed" });
    }
  });

  // Create helper profile
  app.post("/api/profiles/helper", async (req, res) => {
    try {
      const profileData = insertHelperProfileSchema.parse(req.body);
      
      // Check if profile already exists
      const existing = await storage.getHelperProfile(profileData.userId);
      if (existing) {
        const updated = await storage.updateHelperProfile(profileData.userId, profileData);
        return res.json({ profile: updated, message: "Profile updated successfully" });
      }
      
      const profile = await storage.createHelperProfile(profileData);
      res.json({ profile, message: "Profile created successfully" });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Profile creation failed" });
    }
  });

  // Get matches based on schedule and requirements
  app.get("/api/matches", async (req, res) => {
    try {
      const { userId, userType } = req.query;
      
      if (!userId || !userType || typeof userId !== 'string' || typeof userType !== 'string') {
        return res.status(400).json({ message: "Missing userId or userType" });
      }

      const parsedUserId = parseInt(userId, 10);
      if (isNaN(parsedUserId)) {
        return res.status(400).json({ message: "Invalid userId" });
      }

      let matches: any[] = [];
      
      if (userType === "student") {
        // Student looking for helpers
        const studentProfile = await storage.getStudentProfile(parsedUserId);
        if (!studentProfile) {
          return res.status(404).json({ message: "Student profile not found" });
        }
        
        const allHelpers = await storage.getAllHelperProfiles();
        
        // Filter helpers with overlapping availability and smart subject matching
        const matchPromises = allHelpers.map(async (helper) => {
          const studentAvailability = studentProfile.availability as Record<string, string[]>;
          const helperAvailability = helper.availability as Record<string, string[]>;
          
          // Check if there's any day overlap
          const commonDays = Object.keys(studentAvailability).filter(day => 
            helperAvailability[day] && helperAvailability[day].length > 0
          );
          
          if (commonDays.length === 0) {
            return null; // No schedule overlap
          }
          
          // Use Gemini to check subject compatibility (only if API key is available)
          if (process.env.GEMINI_API_KEY) {
            try {
              const subjectMatch = await compareSubjects(studentProfile.subjects, helper.subjects);
              // Return helper if confidence is above 0.3 (30% match threshold)
              return subjectMatch.confidence >= 0.3 ? helper : null;
            } catch (error) {
              // Fallback: return match based on availability alone if Gemini fails
              return helper;
            }
          }
          
          // Without Gemini, match based on availability alone
          return helper;
        });
        
        const matchResults = await Promise.all(matchPromises);
        matches = matchResults.filter(helper => helper !== null);
      } else {
        // Helper looking for students
        const helperProfile = await storage.getHelperProfile(parsedUserId);
        if (!helperProfile) {
          return res.status(404).json({ message: "Helper profile not found" });
        }
        
        const allStudents = await storage.getAllStudentProfiles();
        
        // Filter students with overlapping availability and smart subject matching
        const matchPromises = allStudents.map(async (student) => {
          const helperAvailability = helperProfile.availability as Record<string, string[]>;
          const studentAvailability = student.availability as Record<string, string[]>;
          
          // Check if there's any day overlap
          const commonDays = Object.keys(helperAvailability).filter(day => 
            studentAvailability[day] && studentAvailability[day].length > 0
          );
          
          if (commonDays.length === 0) {
            return null; // No schedule overlap
          }
          
          // Use Gemini to check subject compatibility (only if API key is available)
          if (process.env.GEMINI_API_KEY) {
            try {
              const subjectMatch = await compareSubjects(student.subjects, helperProfile.subjects);
              // Return student if confidence is above 0.3 (30% match threshold)
              return subjectMatch.confidence >= 0.3 ? student : null;
            } catch (error) {
              // Fallback: return match based on availability alone if Gemini fails
              return student;
            }
          }
          
          // Without Gemini, match based on availability alone
          return student;
        });
        
        const matchResults = await Promise.all(matchPromises);
        matches = matchResults.filter(student => student !== null);
      }
      
      res.json({ matches });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch matches" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
