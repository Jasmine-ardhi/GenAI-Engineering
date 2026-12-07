# Assignment 04 — AI University Helpdesk Agent

## Overview

The AI University Helpdesk Agent answers student questions about university policies, deadlines, attendance, examinations, library timings, assignments and scholarships.

It uses a LangChain agent with a custom university information tool. Instead of relying on the language model's general knowledge, the agent retrieves information from a predefined university dataset before responding.

## Technologies Used

- Node.js
- Express.js
- JavaScript (ES Modules)
- LangChain
- Google Gemini
- Zod
- Postman

## Project Structure

```text
assignment-04-university-helpdesk/
├── config/
│   ├── agent.js
│   └── gemini.js
├── data/
│   ├── universityInformation.js
│   └── lookupUniversityInformation.js
├── tools/
│   └── universityTool.js
├── screenshots/
│   ├── success/
│   └── validation/
├── .env
├── .env.example
├── .gitignore
├── package.json
├── server.js
├── test-agent.js
├── test-tool.js
└── test-lookup.js
```

## Setup Instructions

1. Clone or download the project.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file using `.env.example` as a reference.
4. Add your Gemini API key and configure the model and port.

```env
GEMINI_API_KEY=your_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
PORT=5003
```

5. Start the development server:

```bash
npm run dev
```

The API runs at `http://localhost:5003`.

## API Documentation

### POST `/helpdesk/chat`

Accepts a student's question and returns an AI-generated answer using university information retrieved through the custom tool.

**Request body:**

```json
{
  "prompt": "What is the minimum attendance requirement?"
}
```

**Successful response:**

```json
{
  "response": "Students must maintain a minimum attendance of 75%."
}
```

### Error Handling

- `400 Bad Request`: Prompt is missing, empty or invalid.
- `502 Bad Gateway`: Agent execution fails or returns an empty response.

## University Information

The application uses fictional university data covering:

| Topic | Information |
|---|---|
| Attendance | Minimum attendance requirement is 75%. |
| Examination | End-term examinations begin on December 15. |
| Fees | Semester fee deadline is December 5. |
| Library | Open from 8 AM to 10 PM. |
| Assignments | Late submissions carry a 10% penalty per day. |
| Scholarship | Students with CGPA above 9 are eligible to apply for a merit scholarship. |

## Custom Tool

The application defines a custom LangChain tool named `get_university_information`.

It accepts a topic as input, validates it using Zod, and retrieves the matching information from the university dataset.

The agent automatically decides when to call the tool based on the student's question. It can retrieve multiple topics when a question involves more than one university policy.

Unknown topics return a not-found message instead of fabricated information.

## Testing

The API was tested using Postman for:

1. Library operating hours.
2. Semester fee deadline.
3. Attendance requirement.
4. Questions involving multiple topics.
5. Unavailable university information.
6. Scholarship eligibility.
7. Empty prompt validation.

The terminal logs demonstrate custom tool execution and retrieved results.

## Key Learning Outcomes

- Creating custom tools using LangChain.
- Defining tool input schemas with Zod.
- Registering custom tools with an AI agent.
- Understanding automatic tool selection.
- Retrieving internal information instead of relying only on model knowledge.
- Handling unknown information and invalid API requests.
- Inspecting agent tool execution through terminal logs.

## Conclusion

This assignment demonstrates how an AI agent can access internal university information through a custom tool and provide relevant answers to student queries. It also highlights the importance of validation, reliable information retrieval and avoiding unsupported responses.