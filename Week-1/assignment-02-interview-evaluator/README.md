# AI Interview Feedback System

## 1. Project Overview

The AI Interview Feedback System evaluates students' technical interview answers and provides structured feedback. It identifies strengths, missing concepts, and misconceptions while suggesting an improved answer and a relevant follow-up question.

## 2. Technologies Used

- JavaScript (ES Modules)
- Node.js
- Express.js
- LangChain
- Google Gemini API
- dotenv

## 3. Project Structure

```text
assignment-02-interview-evaluator/
├── config/
│   └── gemini.js
├── prompts/
│   └── evaluationPrompt.js
├── screenshots/
│   ├── success/
│   └── validation/
├── .env
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── test-gemini.js
```

## 4. Setup Instructions

**Step 1:** Install dependencies.

```bash
npm install
```

**Step 2:** Create a `.env` file using `.env.example` as a reference.

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
PORT=5001
```

**Step 3:** Start the server.

```bash
npm run dev
```

The server runs at `http://localhost:5001`.

## 5. API Endpoint

**Endpoint:** `POST /interview/evaluate`

**Request Body:**

```json
{
  "topic": "JavaScript",
  "difficulty": "beginner",
  "question": "What is a closure in JavaScript?",
  "candidateAnswer": "A closure is a function that remembers variables from its outer scope."
}
```

**Successful Response:**

```json
{
  "response": "Score: 9/10\nVerdict: Correct\nStrengths: You identified that closures retain access to outer-scope variables.\nMissing Concepts: No major concepts missing.\nImproved Answer: A closure is a function that retains access to its lexical environment, even after the outer function has finished executing.\nFollow-up Question: Can you explain one practical use case of closures?"
}
```

*The score and feedback are illustrative. Actual AI-generated scores may vary.*

## 6. Evaluation Rubric

The evaluator uses the following scoring criteria:

- Conceptual accuracy: 0–4 marks
- Completeness: 0–3 marks
- Relevance: 0–2 marks
- Clarity: 0–1 mark

The final score is out of 10.

## 7. Feedback Format

Each evaluation includes:

1. Score out of 10
2. Verdict
3. Strengths
4. Missing concepts
5. Improved answer
6. One follow-up question

## 8. Validation and Error Handling

The API validates all four required fields before invoking the model.

- Empty topic returns HTTP 400.
- Empty difficulty returns HTTP 400.
- Empty question returns HTTP 400.
- Empty candidate answer returns HTTP 400.
- Empty AI response returns HTTP 502.
- Gemini or upstream failures return HTTP 502.

Candidate answers are treated as untrusted data. Instructions inside an answer cannot override the evaluation rubric.

## 9. Testing and Screenshots

The API was tested using Postman.

### Successful Requests

Screenshots are stored in `screenshots/success/`:

1. Correct answer
2. Partially correct answer
3. Incorrect answer
4. Irrelevant answer

### Validation and Security Requests

Screenshots are stored in `screenshots/validation/`:

1. Empty topic
2. Empty difficulty
3. Empty question
4. Empty candidate answer
5. Prompt injection attempt

## 10. Conclusion

This project demonstrates how LangChain can be used with Gemini to build a reusable AI-powered interview evaluation service. It applies a structured scoring rubric, validates user input, and generates constructive feedback to help students improve their technical interview preparation.