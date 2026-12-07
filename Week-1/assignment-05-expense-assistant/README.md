# Assignment 05 — AI Smart Expense Assistant

## Overview

The AI Smart Expense Assistant helps users understand their monthly spending, track their remaining budget and receive practical budgeting suggestions.

The application uses a LangChain agent with four independent custom tools. JavaScript performs all financial calculations to ensure accurate results, while Google Gemini interprets the retrieved information and generates natural-language responses.

All expense amounts are in Indian Rupees (INR).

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
assignment-05-expense-assistant/
├── config/
│   ├── agent.js
│   └── gemini.js
├── data/
│   ├── expenses.js
│   └── expenseFunctions.js
├── tools/
│   ├── totalExpensesTool.js
│   ├── categoryExpensesTool.js
│   ├── expenseBreakdownTool.js
│   └── budgetStatusTool.js
├── screenshots/
│   ├── success/
│   └── validation/
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
├── test-expenses.js
├── test-tools.js
└── test-agent.js
```

## Setup Instructions

1. Install the dependencies:

```bash
npm install
```

2. Create a `.env` file using `.env.example` as a reference.

3. Add your Gemini API key and configuration:

```env
GEMINI_API_KEY=your_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
PORT=5004
```

4. Start the development server:

```bash
npm run dev
```

The API runs at `http://localhost:5004`.

## API Documentation

### POST `/expenses/chat`

Accepts a natural-language expense question and returns an AI-generated response based on the expense data.

**Request body:**

```json
{
  "prompt": "Where am I spending the most money?"
}
```

**Successful response:**

```json
{
  "response": "Shopping is your highest spending category at INR 5,500."
}
```

### Error Handling

- `400 Bad Request`: Prompt is missing, empty or invalid.
- `502 Bad Gateway`: Agent execution fails or returns an empty response.

## Starter Expense Data

The application uses the following simulated monthly expenses:

| Category | Amount (INR) |
|---|---:|
| Food | 2,200 |
| Travel | 1,800 |
| Shopping | 5,500 |
| Entertainment | 2,200 |
| Utilities | 1,800 |
| **Total** | **13,500** |

Monthly budget: INR 20,000.

Remaining budget: INR 6,500.

## Custom Tools

The application implements four independent LangChain tools:

1. **get_total_expenses:** Calculates the total expenditure across all categories.
2. **get_category_expenses:** Calculates expenditure for a specified category.
3. **get_expense_breakdown:** Groups expenditure by category.
4. **get_budget_status:** Returns the monthly budget, total expenses and remaining balance. It can also check whether a proposed purchase is affordable.

Each tool uses a Zod schema to validate its inputs.

## Calculation and Agent Workflow

JavaScript array methods such as `reduce()` and `filter()` perform the financial calculations. These calculations are independent of the language model.

The four tools are registered with a single LangChain agent. Based on the user's question, the agent selects the relevant tools and can invoke multiple tools for combined questions.

For proposed purchases, the budget tool calculates affordability and the amount by which a purchase would exceed the remaining budget.

The assistant provides suggestions based on actual expense data and does not invent spending records or financial information.

## Testing

The application was tested using Postman for:

1. Total monthly expenditure.
2. Food category expenditure.
3. Highest spending category.
4. Remaining monthly budget.
5. Proposed purchase affordability.
6. Expense reduction suggestions.
7. Unknown expense category.
8. Empty prompt validation.
9. Missing prompt validation.
10. Invalid prompt type validation.

Terminal logs demonstrate custom tool execution and retrieved results.

## Key Learning Outcomes

- Implementing deterministic business logic using JavaScript.
- Creating multiple independent custom tools using LangChain.
- Defining tool input schemas with Zod.
- Registering multiple tools with a single AI agent.
- Understanding automatic tool selection and multi-tool orchestration.
- Separating financial calculations from language model responses.
- Generating data-grounded budgeting suggestions.
- Implementing API validation and error handling.

## Conclusion

This assignment demonstrates how deterministic JavaScript functions and AI agents can work together to build a smart expense assistant. The custom tools provide accurate financial information, while the language model makes the results easier to understand through natural-language responses.