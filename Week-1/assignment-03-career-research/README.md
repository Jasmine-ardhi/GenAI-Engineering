# AI Career Research Assistant

## Project Overview

The AI Career Research Assistant helps students prepare for software engineering roles by researching current industry requirements and comparing them with their existing skills.

It uses a Gemini-powered LangChain agent and Tavily Search to retrieve relevant job-market information and generate personalized learning roadmaps.

## Technologies Used

- JavaScript
- Node.js
- Express.js
- LangChain
- Google Gemini API
- Tavily Search API
- dotenv

## Project Structure

```text
assignment-03-career-research/
├── config/
│   ├── agent.js
│   ├── gemini.js
│   └── tavily.js
├── prompts/
│   └── careerPrompt.js
├── screenshots/
│   ├── success/
│   └── validation/
├── .env
├── .env.example
├── .gitignore
├── package.json
├── server.js
├── test-agent.js
└── test-tavily.js
```

## Setup Instructions

1. Clone or download the project.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
TAVILY_API_KEY=your_tavily_api_key
PORT=5002
```

4. Add your actual API credentials to the `.env` file.
5. Start the development server:

```bash
npm run dev
```

The API will run at `http://localhost:5002`.

## API Documentation

### Endpoint

`POST /career/analyze`

### Sample Request

```json
{
  "targetRole": "Backend Developer",
  "currentSkills": [
    "JavaScript",
    "Node.js",
    "Express",
    "MongoDB"
  ],
  "experienceLevel": "Fresher",
  "location": "India"
}
```

### Response

Returns HTTP 200 with a JSON object containing a single `response` string.

The career analysis includes:

1. Current market requirements based on search results.
2. Existing strengths.
3. Skill gaps and priorities.
4. A four-week learning roadmap.
5. Project recommendations.
6. Relevant source URLs retrieved through Tavily.

## Agent Workflow

1. The API validates the student's profile.
2. The career prompt prepares the research instructions.
3. The LangChain agent uses Gemini to reason about the request.
4. Tavily Search retrieves relevant web information.
5. Gemini analyzes the retrieved results and generates the career recommendations.
6. The API extracts and returns only the final AI response.

## Validation and Error Handling

- HTTP 400: Missing or invalid request fields.
- HTTP 502: AI service failure or empty agent response.
- Current market claims are grounded in retrieved search results.
- Search results are treated as untrusted evidence.
- The assistant must disclose insufficient research evidence instead of fabricating information.

## Testing

The application was tested using Postman and terminal-based checks.

### Successful Tests

- Backend Developer career analysis.
- Frontend Developer career analysis.
- Beginner AI Engineer career analysis with an empty skills array.
- Tavily search and agent tool execution.

### Validation Tests

- Missing target role.
- Invalid current skills type.

Screenshots of successful and validation tests are available in the `screenshots/` directory.

## Conclusion

This project demonstrates how search-enabled AI agents can combine web research with language-model reasoning. It provides students with role-specific skill-gap analysis, practical learning roadmaps and project recommendations based on retrieved industry information.