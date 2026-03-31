# LangChain Intent Recognition Graph

A simple intelligent routing system built with LangChain and LangGraph that uses OpenRouter AI to identify user intent and execute actions. This is an educational project to learn about AI agent workflows, state management, and LangSmith tracing.

## 🎯 Project Overview

This application leverages a multi-step AI agent workflow to:

1. **Identify User Intent** - Uses OpenRouter API with configurable LLM models to understand what the user wants to do
2. **Route Commands** - Based on the identified intent (uppercase, lowercase, reverse, unknown), routes to the appropriate processor
3. **Execute Actions** - Transforms the user input according to the identified intent
4. **Track Execution** - Integrates with LangSmith for complete visibility into the agent's decision-making process

### Key Features

- 🤖 **Intent Recognition** - Uses OpenRouter API to identify user intent
- 📊 **LangSmith Tracing** - Visualize the execution flow with LangSmith
- 🔀 **Graph-Based Routing** - Uses LangGraph's StateGraph for conditional routing
- 🛡️ **Type-Safe** - Uses Zod for state validation
- 🔧 **Configurable** - Environment-based configuration
- 🎭 **Error Handling** - Defaults to 'unknown' for unrecognized intents

## 🏗️ Architecture

### Workflow Graph

```
START 
  ↓
[Identify Intent] ← Uses OpenRouter to classify user input
  ↓
  ├─→ [UPPERCASE] → Transform to uppercase
  ├─→ [LOWERCASE] → Transform to lowercase
  ├─→ [REVERSE]   → Reverse the string
  └─→ [FALLBACK]  → Handle unknown intents
  ↓
[Generate Chat Response] ← Format the output
  ↓
END
```

### Core Components

#### 1. Intent Identification Node (`identifyIntentNode.ts`)
- Sends user input to OpenRouter API
- Uses a carefully crafted system prompt to ensure reliable intent classification
- Handles errors gracefully, defaulting to 'unknown' intent

#### 2. Transformation Nodes
- **UpperCaseNode** - Converts text to uppercase
- **LowerCaseNode** - Converts text to lowercase
- **ReverseNode** - Reverses the string
- **FallbackNode** - Handles unrecognized intents

#### 3. Response Aggregation (`chatResponseNode.ts`)
- Formats the transformed output for the user
- Prepares the final response payload

#### 4. OpenRouter Service (`openrouter/openrouterService.ts`)
- Encapsulates all OpenRouter API interactions
- Manages model selection and provider configuration
- Handles retries and error scenarios
- Returns structured responses with model metadata

### Graph State Management

State flows through the graph as a strongly-typed object:

```typescript
{
  messages: BaseMessage[],      // User input and conversation history
  output: string,               // Processed output
  command: enum[4]              // Identified intent
}
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 20
- **OpenRouter API Key** - Get one at [openrouter.ai](https://openrouter.ai)
- **LangSmith API Key** (optional but recommended) - Sign up at [smith.langchain.com](https://smith.langchain.com)

### Installation

```bash
# Navigate to project directory
cd langchain-intro

# Install dependencies
npm install

# Create .env file with required variables
cat > .env << EOF
OPENROUTER_API_KEY=your_openrouter_api_key_here
LANGCHAIN_TRACING_V2=true
LANGCHAIN_API_KEY=your_langsmith_api_key_here
LANGCHAIN_PROJECT=langchain-intro
EOF
```

### Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `OPENROUTER_API_KEY` | ✅ Yes | - | Your OpenRouter API key |
| `LANGCHAIN_TRACING_V2` | ✅ Yes | - | Enable LangSmith tracing (set to 'true') |
| `LANGCHAIN_API_KEY` | ❌ Optional | - | LangSmith API key for trace visibility |
| `LANGCHAIN_PROJECT` | ❌ Optional | - | Project name in LangSmith dashboard |

### Running the Application

#### Development Mode (with debugger)

```bash
npm run dev
```

The server will start on `http://localhost:3000` with Node debugger enabled on port 9229.

#### Production Build

```bash
npm test  # Run tests first
node --env-file .env src/index.ts
```

#### LangGraph Studio Integration

For local graph visualization and debugging:

```bash
npm run langgraph:serve
```

Then open http://localhost:8000 to access the LangGraph Studio interface.

## 🧪 Testing

### Run All Tests
```bash
npm test
```

### Watch Mode for Development
```bash
npm run test:dev
```

### Test File Location
Tests are located in `./tests/**/*.test.ts` and use Node's built-in test runner.

## 📡 API Usage

### Endpoint

```
POST /chat
Content-Type: application/json
```

### Request Schema

```typescript
{
  question: string  // Minimum 5 characters
}
```

### Response

```typescript
string  // The processed/transformed output
```

## 💡 Usage Examples

### Example 1: Uppercase Transformation

```bash
curl -X POST http://localhost:3000/chat \
  -H "Content-Type: application/json" \
  -d '{"question": "make this uppercase please"}'
```

**Response:**
```
MAKE THIS UPPERCASE PLEASE
```

### Example 2: Lowercase Transformation

```bash
curl -X POST http://localhost:3000/chat \
  -H "Content-Type: application/json" \
  -d '{"question": "CONVERT THIS TO LOWERCASE"}'
```

**Response:**
```
convert this to lowercase
```

### Example 3: Reverse String

```bash
curl -X POST http://localhost:3000/chat \
  -H "Content-Type: application/json" \
  -d '{"question": "oditrevni si sihT :egassem siht esrever"}'
```

**Response:**
```
reverse this message: This is inverted
```

### Example 4: Unknown Intent (Fallback)

```bash
curl -X POST http://localhost:3000/chat \
  -H "Content-Type: application/json" \
  -d '{"question": "tell me a joke about TypeScript"}'
```

**Response:**
```
I did not understand your request. Please try one of the following: uppercase, lowercase, reverse
```

### Using jq for Pretty Output

```bash
curl -X POST http://localhost:3000/chat \
  -H "Content-Type: application/json" \
  -d '{"question": "reverse the word hello"}' | jq '.'
```

### Batch Testing

```bash
#!/bin/bash
for question in \
  "make this uppercase" \
  "CONVERT THIS" \
  "reverse my words" \
  "random question"
do
  echo "Query: $question"
  curl -s -X POST http://localhost:3000/chat \
    -H "Content-Type: application/json" \
    -d "{\"question\": \"$question\"}"
  echo -e "\n---\n"
done
```

## 🔍 LangSmith Integration

### Enabling Tracing

Once you've set your LangSmith credentials in `.env`, all requests automatically get traced:

1. Each request creates a trace in LangSmith
2. You can see the complete execution flow:
   - ✓ Input message
   - ✓ OpenRouter API call
   - ✓ Intent classification result
   - ✓ Routing decision
   - ✓ Transformation execution
   - ✓ Final output

### Viewing Traces

1. Go to [smith.langchain.com](https://smith.langchain.com)
2. Navigate to your project (`langchain-intro` by default)
3. Click on a trace to see:
   - Token usage and costs
   - Latency breakdown
   - LLM response details
   - Complete execution timeline

### Example Trace Insights

A typical successful trace shows:
- **Intent Identification** - 0.3s (OpenRouter API call)
- **Transformation** - 0.01s (string processing)
- **Response Generation** - 0.02s
- **Total Latency** - ~0.35s

Failed intents are clearly logged, helping you improve prompts over time.

## 📁 Project Structure

```
src/
├── index.ts                    # Entry point
├── server.ts                   # Fastify HTTP server setup
├── config.ts                   # Configuration exports (if exists)
├── openrouter/
│   ├── config.ts              # OpenRouter configuration & system prompt
│   └── openrouterService.ts   # OpenRouter API client
└── graph/
    ├── graph.ts               # Main workflow graph definition
    ├── factory.ts             # Graph factory for LangGraph Studio
    └── nodes/
        ├── identifyIntentNode.ts      # Intent classification
        ├── chatResponseNode.ts        # Response formatting
        ├── upperCaseNode.ts           # Uppercase transformation
        ├── lowerCaseNode.ts           # Lowercase transformation
        ├── reverseNode.ts             # String reversal
        └── fallbackNode.ts            # Fallback handler
tests/
└── router.e2e.test.ts         # End-to-end tests
```

## 🔐 Security Best Practices

1. **Never commit `.env` files** - Add to `.gitignore`
2. **Use environment variables** - Don't hardcode API keys
3. **Validate input** - Enforce minimum length (5 chars)

## 📚 References

- [LangChain Documentation](https://js.langchain.com/)
- [LangGraph Guide](https://langchain-ai.github.io/langgraph/)
- [OpenRouter API Docs](https://openrouter.ai/docs)
- [LangSmith Tracing](https://docs.smith.langchain.com/)
- [Fastify Framework](https://www.fastify.io/)

## 📝 License

ISC
