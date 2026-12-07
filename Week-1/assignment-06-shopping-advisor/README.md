# Assignment 06 — AI Shopping Advisor and Market Comparison Agent

## Overview

The AI Shopping Advisor is an intelligent shopping assistant built using Node.js, Express, LangChain, and Google Gemini. It helps users find products from an internal product catalogue, filter products according to their requirements, check stock availability, and compare internal prices with external online information.

The application uses custom tools for internal product operations and Tavily Search for external market research.

## Technologies Used

- Node.js
- Express.js
- JavaScript (ES Modules)
- LangChain
- Google Gemini
- Tavily Search
- Zod
- Postman

## Project Structure

```text
assignment-06-shopping-advisor/
│
├── config/
│   ├── agent.js
│   ├── gemini.js
│   └── tavily.js
│
├── data/
│   ├── products.js
│   └── productFunctions.js
│
├── tools/
│   ├── searchProductTool.js
│   ├── filterProductsTool.js
│   └── checkStockTool.js
│
├── screenshots/
│   ├── success/
│   └── validation/
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
├── server.js
├── test-products.js
├── test-tools.js
├── test-tavily.js
└── test-agent.js
```

## Features

1. **Product Search:** Finds products by name in the internal catalogue.
2. **Product Filtering:** Filters products by category, maximum price, and minimum RAM.
3. **Stock Checking:** Checks whether a product is available or out of stock.
4. **Market Comparison:** Uses Tavily Search to retrieve external product prices and specifications when requested.
5. **Budget-Aware Suggestions:** Helps users select products according to their budget and requirements.
6. **Multi-Tool Agent:** Automatically selects and combines relevant tools to answer user queries.
7. **Input Validation:** Rejects empty or missing prompts with an appropriate HTTP 400 response.

## Internal Product Catalogue

The application contains the following fictional products:

| Product | Category | Price | Stock |
|---|---|---:|---:|
| Lenovo IdeaPad | Laptop | ₹45,000 | 8 |
| ASUS Vivobook | Laptop | ₹55,000 | 5 |
| MacBook Air | Laptop | ₹90,000 | 3 |
| Dell Inspiron | Laptop | ₹60,000 | 0 |
| Logitech Mouse | Accessories | ₹1,500 | 20 |
| Mechanical Keyboard | Accessories | ₹3,500 | 12 |

## Custom Tools

The agent uses three custom tools:

### 1. search_product

Searches the internal catalogue using a product name and returns the matching product information.

### 2. filter_products

Filters products according to:
- Category
- Maximum price
- Minimum RAM capacity

The maximum price is inclusive.

### 3. check_stock

Checks the stock availability of a product and identifies whether it can currently be purchased.

### External Search Tool

**Tavily Search** retrieves external market information when users request online price comparisons, current offers, or product research.

The agent distinguishes external information from the fictional internal catalogue and includes retrieved source URLs in market comparisons.

## Agent Workflow

1. The user submits a shopping-related question.
2. The Express API validates the incoming prompt.
3. The LangChain agent interprets the request.
4. The agent selects the appropriate internal tools or Tavily Search.
5. The tools retrieve product information, apply filters, or check stock.
6. The agent processes the results and generates a final response.
7. The API returns the response as JSON.

External search results are treated as untrusted information, and the agent does not invent prices, availability, or source links.

## Installation and Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
TAVILY_API_KEY=your_tavily_api_key
PORT=5005
```

Replace the placeholder API keys with your actual keys.

### 3. Start the application

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The server runs at:

```text
http://localhost:5005
```

## API Documentation

### Endpoint

`POST /shopping/chat`

**Request URL:**

```text
http://localhost:5005/shopping/chat
```

**Request Body:**

```json
{
  "prompt": "Recommend an available laptop under INR 60000 with 16GB RAM."
}
```

**Successful Response — HTTP 200**

```json
{
  "response": "The ASUS Vivobook is an available option..."
}
```

**Validation Response — HTTP 400**

Returned when the prompt is missing, empty, or not a string.

**Agent Failure — HTTP 502**

Returned when the agent fails or cannot generate a valid response.

## Testing

The application was tested using JavaScript test files and Postman.

The test scenarios include:

- Searching for MacBook Air and retrieving its internal price.
- Filtering laptops within a specified budget.
- Checking Dell Inspiron's stock availability.
- Recommending an available laptop with at least 16GB RAM.
- Comparing ASUS Vivobook with external online information.
- Finding a laptop and accessory within a combined budget.
- Answering general knowledge questions without unnecessary tool calls.
- Validating empty and missing prompts.

Terminal logs were also checked to verify agent tool execution.

## Conclusion

This assignment demonstrates how an AI agent can combine internal business tools with external web search to provide useful shopping recommendations. It uses deterministic JavaScript functions for catalogue operations and LangChain for intelligent tool selection. The application also considers stock availability, budget constraints, and the reliability of external information.