// Base configuration for AI API calls
// Ensure your base URL is correctly defined in your env variables or config
const AI_BASE_URL = 'https://portfolio-backend-rouge-ten.vercel.app/api/v1'

/**
 * Modern AI Service to handle Gemini API interactions
 */
export const AiService = {
  /**
   * Sends a user message to the AI Gemini API endpoint
   * @param {string} message - The user's input/question
   * @returns {Promise<object>} - Returns the full JSON response (which should contain { reply: string })
   */
  chat: async (message:any) => {
    try {
      // Input validation before making the request
      if (!message || !message.trim()) {
        throw new Error("Message cannot be empty.");
      }

      // Making the modern fetch base API request
      const response = await fetch(`${AI_BASE_URL}/ai/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Add any required authentication tokens here, e.g.,
          // 'Authorization': `Bearer ${process.env.NEXT_PUBLIC_API_TOKEN}`, 
        },
        body: JSON.stringify({ message: message.trim() }),
      });

      // Handling non-OK responses (e.g., 400, 500)
      if (!response.ok) {
        throw new Error(`AI API error: ${response.status} ${response.statusText}`);
      }

      // Return the JSON response for the component to use
      const data = await response.json();
      return data;

    } catch (error:any) {
      console.error("AiService.chat Error:", error.message);
      // Throwing error back to the component so it can handle UI feedback
      throw error; 
    }
  },
};