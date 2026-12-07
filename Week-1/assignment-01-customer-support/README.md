# AI Customer Support Assistant

## 1. Project Overview

The AI Customer Support Assistant is a backend application that uses Google's Gemini API to generate helpful and policy-compliant responses to customer complaints. It supports professional, friendly, and apologetic tones.

## 2. Technologies Used

- JavaScript (ES Modules)
- Node.js
- Express.js
- Google Gemini API
- dotenv

## 3. Project Structure

```text
assignment-01-customer-support/
├── config/
│   └── gemini.js
├── data/
│   └── policies.js
├── prompts/
│   └── supportPrompt.js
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

## 4. Company Policies

The assistant follows these company policies:

1. Returns are accepted within seven days of delivery.
2. Refunds take five to seven business days after approval.
3. Damaged products are eligible for replacement after verification.
4. Orders may be cancelled only before shipment.

The assistant must not invent policies or promise refunds, replacements, or compensation without the required approval or verification.

## 5. Setup Instructions

**Step 1:** Install dependencies.

```bash
npm install
```

**Step 2:** Create a `.env` file using `.env.example` as a reference.

Add your Gemini API key and model configuration:

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
PORT=5000
```

**Step 3:** Start the development server.

```bash
npm run dev
```

The server runs at `http://localhost:5000`.

## 6. API Endpoint

**Endpoint:** `POST /support/reply`

**Request Body:**

```json
{
  "customerName": "Rahul",
  "complaint": "I received a damaged product yesterday.",
  "tone": "professional"
}
```

**Successful Response:**

```json
{
  "response": "Hello Rahul, we are sorry to hear that your product arrived damaged. Damaged products are eligible for replacement after verification. Please contact our support team to proceed."
}
```

## 7. Validation and Error Handling

The API validates all required fields before calling Gemini.

- Missing or empty customer name returns HTTP 400.
- Missing or empty complaint returns HTTP 400.
- Invalid or missing tone returns HTTP 400.
- Empty AI responses return HTTP 502.
- Gemini API failures return HTTP 502.

## 8. Supported Tones

- **Professional:** Clear and formal responses.
- **Friendly:** Warm and approachable responses.
- **Apologetic:** Empathetic responses that acknowledge customer concerns.

## 9. Testing and Screenshots

The API was tested using Postman.

### Successful Requests

Screenshots are available in `screenshots/success/`:

1. Damaged product complaint
2. Return request after 15 days
3. Refund approved two days ago
4. Unauthorized compensation demand
5. Cancellation after shipment

### Validation Requests

Screenshots are available in `screenshots/validation/`:

1. Empty complaint
2. Invalid tone
3. Missing customer name
4. Missing tone

## 10. Conclusion

This project demonstrates how to integrate the Gemini API into an Express backend to build an AI-powered customer support assistant. It uses reusable configuration, structured prompts, input validation, and company policy context to generate relevant and responsible customer responses.