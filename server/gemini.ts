import { GoogleGenAI } from "@google/genai";

// DON'T DELETE THIS COMMENT
// Follow these instructions when using this blueprint:
// - Note that the newest Gemini model series is "gemini-2.5-flash" or gemini-2.5-pro"
//   - do not change this unless explicitly requested by the user

// This API key is from Gemini Developer API Key, not vertex AI API Key
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface SubjectMatch {
  isMatch: boolean;
  confidence: number;
  explanation: string;
}

export async function compareSubjects(
  studentNeeds: string[],
  helperSkills: string[]
): Promise<SubjectMatch> {
  try {
    // If either list is empty, return no match
    if (studentNeeds.length === 0 || helperSkills.length === 0) {
      return { isMatch: false, confidence: 0, explanation: "One or both lists are empty" };
    }

    const systemPrompt = `You are an expert at matching student needs with helper skills in an academic peer support context.
Analyze if a helper's skills can address a student's needs, even if they use different words.
Consider semantic similarity and whether the helper's expertise could genuinely help the student.

Examples of matches:
- "listening" can help with "attention span" or "notetaking" (active listening supports focus)
- "time management" matches "procrastination" or "organization"
- "math tutoring" matches "calculus help" or "algebra problems"
- "mental health support" matches "stress management" or "anxiety"

Respond with JSON in this exact format:
{
  "isMatch": boolean,
  "confidence": number between 0 and 1,
  "explanation": brief explanation of why they match or don't
}`;

    const prompt = `Student needs help with: ${studentNeeds.join(", ")}
Helper offers skills in: ${helperSkills.join(", ")}

Can this helper meaningfully support this student's needs?`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          properties: {
            isMatch: { type: "boolean" },
            confidence: { type: "number" },
            explanation: { type: "string" },
          },
          required: ["isMatch", "confidence", "explanation"],
        },
      },
      contents: prompt,
    });

    const rawJson = response.text;

    if (rawJson) {
      const data: SubjectMatch = JSON.parse(rawJson);
      return data;
    } else {
      throw new Error("Empty response from model");
    }
  } catch (error) {
    console.error("Gemini API error:", error);
    // Fallback to simple substring matching if Gemini fails
    const hasSubjectMatch = studentNeeds.some(need => 
      helperSkills.some(skill => 
        skill.toLowerCase().includes(need.toLowerCase()) || 
        need.toLowerCase().includes(skill.toLowerCase())
      )
    );
    return { 
      isMatch: hasSubjectMatch, 
      confidence: hasSubjectMatch ? 0.5 : 0, 
      explanation: "Fallback to simple text matching due to API error" 
    };
  }
}
