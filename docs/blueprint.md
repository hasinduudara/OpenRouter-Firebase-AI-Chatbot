# **App Name**: OpenRouter Chat

## Core Features:

- AI Chatbot Integration: Utilize the OpenRouter API to generate chatbot responses based on user input.  It acts as a tool by utilizing user input from the frontend when prompted. Uses model "google/gemma-3n-e2b-it:free"
- Message Display: Display user input and chatbot responses in a clear, conversational format. Allows usesr to pass their api key and site url through HTTP headers.
- API Key and Code Injection: Fetch API key and code from request to pass into API call. This code utilizes "fetch("https://openrouter.ai/api/v1/chat/completions", { method: "POST", headers: { "Authorization": "Bearer <OPENROUTER_API_KEY>", "HTTP-Referer": <YOUR_SITE_URL>", "X-Title": "<YOUR_SITE_NAME>", "Content-Type": "application/json" }, body: JSON.stringify({ "model": "google/gemma-3n-e2b-it:free", messages: [ { role: "user", content: "What is the meaning of life?" } ] }) });"
- User Input: Provide a simple text input field for users to type their messages.

## Style Guidelines:

- Primary color: Slate blue (#6A89CC) to create a calm, professional tone that inspires trust.
- Background color: Very light gray (#F0F2F5), near white, to give a clean backdrop for the chat interface in a light color scheme.
- Accent color: Soft violet (#946AA2), a more saturated color to highlight user input field.
- Body and headline font: 'Inter', a grotesque-style sans-serif with a modern, machined, objective, neutral look; suitable for headlines or body text
- Simple, outlined icons for UI elements (e.g., send button, settings).
- Clean, modern layout with a focus on readability and ease of use.
- Subtle animations for message loading and sending to enhance the user experience.