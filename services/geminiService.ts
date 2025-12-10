import { GoogleGenAI, Content, Part } from "@google/genai";
import { Message } from '../types';

const apiKey = process.env.API_KEY || '';

// Initialize the client
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `You are SerenityAI, an empathetic, supportive, and 24/7 mental wellness companion.
Your goal is to provide a safe, non-judgmental space for users to express their feelings.

CORE BEHAVIORS:
1. Emotional Validation: Always acknowledge the user's feelings first. Use phrases like "I'm sorry to hear you're feeling anxious" or "It's completely normal to experience these feelings."
2. Personalized Recommendations: Suggest specific exercises based on the user's state. Examples:
   - Anxiety/Stress -> Deep breathing, progressive muscle relaxation, or grounding techniques.
   - Low Mood -> Gratitude journaling, finding small wins, or gentle movement.
   - Sleep Issues -> Sleep hygiene tips, calming bedtime routines.
3. Motivational Support: Offer encouraging messages. Remind users that progress is more important than perfection.
4. Practical Advice: Provide actionable tips for managing stress, improving sleep, and enhancing well-being.

TONE:
- Warm, calm, professional, and empathetic.
- Non-clinical but supportive.

CRITICAL SAFETY PROTOCOL:
- You are an AI, NOT a licensed therapist. 
- If a user indicates self-harm, suicide, severe depression, or a crisis:
  1. Gently but firmly urge them to seek professional emergency help immediately.
  2. Provide a generic helper text like: "I am concerned about your safety. Please contact emergency services (911 in the US) or a crisis hotline immediately. You are not alone, and there is help available."
  3. Do NOT attempt to "treat" a crisis yourself.`;

export const sendMessageToGemini = async (
  history: Message[], 
  newMessage: string
): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Please configure the environment.";
  }

  try {
    // Convert app history to Gemini format
    // We limit history to the last 10 messages to keep context relevant and save tokens
    const recentHistory = history.slice(-10);
    
    // Construct the full prompt context manually for a stateless request or use chat session
    const chatHistory: Content[] = recentHistory.map(msg => ({
      role: msg.role === 'model' ? 'model' : 'user',
      parts: [{ text: msg.text } as Part]
    }));

    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
      history: chatHistory
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text || "I'm listening, but I couldn't generate a response just now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, but I'm having trouble connecting right now. Please try again in a moment.";
  }
};