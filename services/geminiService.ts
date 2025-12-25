
import { GoogleGenAI, Type } from "@google/genai";
import { Subject, TestData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateTestContent = async (
  subject: Subject,
  chapters: string[],
  difficulty: 'Easy' | 'Medium' | 'Hard'
): Promise<TestData> => {
  const prompt = `Generate a comprehensive high school test for Class 10th (Punjab Textbook Board Syllabus).
  Subject: ${subject}
  Chapters: ${chapters.join(', ')}
  Difficulty: ${difficulty}
  
  Please provide:
  1. 5 Multiple Choice Questions (Objective)
  2. 5 Short Questions
  3. 2 Long Questions (Subjective)
  
  Ensure questions align strictly with PTB Class 10th standards.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          sections: {
            type: Type.OBJECT,
            properties: {
              objective: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    text: { type: Type.STRING },
                    options: { type: Type.ARRAY, items: { type: Type.STRING } },
                    correctAnswer: { type: Type.STRING },
                    marks: { type: Type.NUMBER }
                  },
                  required: ["id", "text", "options", "marks"]
                }
              },
              shortQuestions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    text: { type: Type.STRING },
                    marks: { type: Type.NUMBER }
                  },
                  required: ["id", "text", "marks"]
                }
              },
              longQuestions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    text: { type: Type.STRING },
                    marks: { type: Type.NUMBER }
                  },
                  required: ["id", "text", "marks"]
                }
              }
            }
          },
          totalMarks: { type: Type.NUMBER },
          timeAllowed: { type: Type.STRING }
        },
        required: ["sections", "totalMarks", "timeAllowed"]
      }
    }
  });

  const rawData = JSON.parse(response.text);
  
  return {
    schoolName: "THE ROYAL CAMBRIDGE",
    subject,
    class: "10th",
    testType: "Chapter Test",
    totalMarks: rawData.totalMarks || 50,
    timeAllowed: rawData.timeAllowed || "1.5 Hours",
    date: new Date().toLocaleDateString('en-GB'),
    sections: rawData.sections
  };
};
