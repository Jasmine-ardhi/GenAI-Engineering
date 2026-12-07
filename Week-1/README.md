# GenAI Engineering — Week 1

A collection of six hands-on Generative AI assignments focused on building LLM-powered applications, integrating external APIs, and developing intelligent AI agents with tool-calling capabilities.

**Repository:** [AI-Engineering-Week-1](https://github.com/Jasmine-ardhi/AI-Engineering-Week-1)

## Overview

This repository contains six independent projects developed as part of GenAI Engineering Week 1. Each assignment introduces a new concept and builds upon the previous one, progressing from basic LLM integration to multi-tool AI agents.

The projects use JavaScript, Node.js, Express, Google Gemini, LangChain, Tavily Search, and Zod.

## Assignments

| No. | Assignment | Main Concepts |
|---|---|---|
| 01 | AI Customer Support Assistant | Gemini SDK, Prompt Engineering |
| 02 | AI Interview Feedback System | LangChain, LLM Invocation |
| 03 | AI Career Research Assistant | AI Agents, Tavily Search |
| 04 | AI University Helpdesk Agent | Custom Tools, Zod |
| 05 | AI Smart Expense Assistant | Multi-Tool Agents, Data Processing |
| 06 | AI Shopping Advisor | Internal Tools, External Search, Market Comparison |

### Assignment 01 — AI Customer Support Assistant

Built an AI-powered customer support application that generates responses to customer complaints using predefined company policies.

**Key features:**
- Integrates Google Gemini using its native SDK.
- Generates responses in professional, friendly, and apologetic tones.
- Uses policy-based prompt engineering.
- Avoids inventing refund approvals, compensation, or company policies.
- Validates incoming requests.

**API:** `POST /support/reply`

### Assignment 02 — AI Interview Feedback System

Developed an AI-based interview evaluation system that evaluates candidate answers and provides structured feedback.

**Key features:**
- Uses LangChain with Google Gemini.
- Evaluates answers based on accuracy, completeness, relevance, and clarity.
- Generates scores out of 10.
- Identifies strengths and missing concepts.
- Provides improved answers and follow-up questions.

**API:** `POST /interview/evaluate`

### Assignment 03 — AI Career Research Assistant

Built an AI agent that researches current industry requirements and generates personalized career roadmaps.

**Key features:**
- Uses LangChain `createAgent()`.
- Integrates Tavily Search for external research.
- Analyzes skills against target job roles.
- Identifies skill gaps and learning priorities.
- Generates a four-week learning roadmap.
- Includes retrieved source URLs in research responses.

**API:** `POST /career/analyze`

### Assignment 04 — AI University Helpdesk Agent

Developed an AI university helpdesk that retrieves information from a fictional university knowledge base using custom tools.

**Key features:**
- Creates custom tools using LangChain and Zod.
- Retrieves information about attendance, examinations, fees, library timings, assignments, and scholarships.
- Automatically selects tools based on user questions.
- Supports questions involving multiple topics.
- Handles unavailable information without making assumptions.

**API:** `POST /helpdesk/chat`

### Assignment 05 — AI Smart Expense Assistant

Built an AI-powered expense assistant that analyzes spending data and answers budget-related questions.

**Key features:**
- Uses multiple custom LangChain tools.
- Calculates total expenses and category-wise spending using JavaScript.
- Generates expense breakdowns.
- Checks monthly budget status.
- Evaluates proposed purchases against the available budget.
- Provides data-based expense reduction suggestions.

**API:** `POST /expenses/chat`

### Assignment 06 — AI Shopping Advisor and Market Comparison Agent

Developed an AI shopping assistant that combines an internal product catalogue with external market research.

**Key features:**
- Implements custom product search, filtering, and stock-checking tools.
- Filters products by category, maximum price, and minimum RAM.
- Integrates Tavily Search for external market research.
- Compares internal catalogue prices with external online information.
- Considers stock availability and budget constraints.
- Provides product recommendations based on user requirements.

**API:** `POST /shopping/chat`

## Technology Stack

| Technology | Purpose |
|---|---|
| JavaScript (ES Modules) | Application development |
| Node.js | Runtime environment |
| Express.js | REST API development |
| Google Gemini | Large Language Model |
| LangChain | LLM integration and agent development |
| Tavily Search | External web research |
| Zod | Input validation and tool schemas |
| Postman | API testing |
| Git and GitHub | Version control |

## Learning Progression

The assignments follow a progressive learning approach:

1. **LLM Integration:** Connecting applications with Google Gemini and designing effective prompts.
2. **LangChain:** Using reusable model clients and invoking LLMs.
3. **AI Agents:** Creating agents capable of researching information using external tools.
4. **Custom Tool Development:** Defining tools with schemas and registering them with agents.
5. **Multi-Tool Agents:** Combining multiple deterministic tools to solve practical problems.
6. **Tool Orchestration:** Combining internal business tools with external web search.

## Repository Structure

```text
AI-Engineering-Week-1/
│
├── assignment-01-customer-support/
│
├── assignment-02-interview-evaluator/
│
├── assignment-03-career-research/
│
├── assignment-04-university-helpdesk/
│
├── assignment-05-expense-assistant/
│
├── assignment-06-shopping-advisor/
│
├── .gitignore
└── README.md
```

Each assignment is an independent Node.js application with its own dependencies, configuration, source files, and screenshots.

## Getting Started

### Prerequisites

- Node.js and npm
- Google Gemini API key
- Tavily API key (required for Assignments 03 and 06)
- Postman (for API testing)

### 1. Clone the repository

```bash
git clone https://github.com/Jasmine-ardhi/AI-Engineering-Week-1.git
cd AI-Engineering-Week-1
```

### 2. Navigate to an assignment

For example:

```bash
cd assignment-01-customer-support
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file using the corresponding `.env.example` as a reference.

Add the required API keys and configuration values.

Never commit actual API keys or `.env` files.

### 5. Start the application

Development mode:

```bash
npm run dev
```

Alternatively:

```bash
npm start
```

Each assignment has its own port configuration. Refer to its individual README for the exact API endpoint and setup instructions.

## API Endpoints

| Assignment | Method | Endpoint |
|---|---|---|
| Customer Support | POST | `/support/reply` |
| Interview Evaluator | POST | `/interview/evaluate` |
| Career Research | POST | `/career/analyze` |
| University Helpdesk | POST | `/helpdesk/chat` |
| Expense Assistant | POST | `/expenses/chat` |
| Shopping Advisor | POST | `/shopping/chat` |

All six applications expose REST APIs that accept JSON requests.

Successful responses generally follow this structure:

```json
{
  "response": "AI-generated response"
}
```

Input validation errors return HTTP 400, while model or agent failures return HTTP 502.

## Testing

The applications were tested using:
- Individual JavaScript test files for model and tool integration.
- Postman requests for successful API responses.
- Validation tests for missing and invalid inputs.
- Terminal logs to verify agent tool execution.
- Screenshots documenting API responses and validation behaviour.

Screenshots are organized inside the respective assignment folders.

## Key Concepts Practiced

- Prompt Engineering
- Gemini API Integration
- LangChain Model Integration
- AI Agent Creation
- Tool Calling and Tool Orchestration
- Custom Tool Development
- Zod Schema Validation
- External Web Search
- Deterministic Business Logic
- REST API Development
- Error Handling
- Environment Variable Management
- API Testing with Postman

## Conclusion

GenAI Engineering Week 1 provided practical experience in developing LLM-powered applications and autonomous tool-using agents.

Starting with basic Gemini integration, the assignments progressively introduced LangChain, external research, custom tools, and multi-tool workflows.

The final projects demonstrate how LLMs can be combined with deterministic application logic and external information sources to solve practical problems across customer support, education, career planning, personal finance, and e-commerce.

---

**GenAI Engineering — Week 1**  
*Learning by building, testing, and improving.*