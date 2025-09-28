// Import the necessary libraries
require('dotenv').config(); // Loads environment variables from .env file
const OpenAI = require('openai');

// Initialize the OpenAI client with your API key
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Generates a list of sub-tasks for a given feature request using AI.
 * @param {string} featureTitle The title of the feature request.
 * @returns {Promise<Array<{title: string}>>} A promise that resolves to an array of task objects.
 */
async function generateTasks(featureTitle) {
  const prompt = `
    You are an expert software project manager.
    Your role is to break down a high-level feature request into a list of smaller, actionable technical sub-tasks for a developer.
    Based on the following feature request, generate a list of tasks.
    Return the response as a valid JSON array of objects, where each object has a single key "title".

    Example:
    Feature Request: "Implement user login with Google Auth"
    Response:
    [
      {"title": "Backend: Set up Passport.js with Google OAuth 2.0 strategy"},
      {"title": "Backend: Create /auth/google endpoint for initiating login"},
      {"title": "Frontend: Design and build 'Login with Google' button component"},
      {"title": "Database: Add 'googleId' column to the Users table"}
    ]

    Feature Request: "${featureTitle}"
    Response:
  `;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo", // Or "gpt-4" if you have access
      messages: [{ role: "user", content: prompt }],
      temperature: 0.5, // A little creativity is okay
    });

    const content = response.choices[0].message.content;
    // The AI might return the JSON wrapped in markdown, so we clean it up.
    const cleanedContent = content.replace(/```json\n|```/g, '').trim();
    return JSON.parse(cleanedContent);
  } catch (error) {
    console.error("Error generating tasks from AI:", error);
    return []; // Return an empty array on error
  }
}

// Export the function to be used in other files
module.exports = { generateTasks };
