# Terminal-Based AI Chat System (Groq + Gemini)

A terminal-based AI chatbot that integrates with multiple LLM providers — **Groq** and **Google Gemini** — with dynamic model switching and automatic fallback.

---

## Features

* Terminal-based interactive chatbot
* Switch between Groq and Gemini models at runtime
* Automatic fallback system (failover handling)
* Secure API key management using `.env`
* Colored terminal output for better UX
* Error handling for API failures and invalid inputs


## earning Outcomes

This project demonstrates:

* LLM API Integration
* Async JavaScript (`async/await`)
* Environment Variable Management
* Model Switching Logic
* Fallback Architecture (Resilient Systems)
* CLI Application Development


## Project Structure

/AI-Terminal-ChatBot
├── services/
│   ├── groq.js        # Groq API integration
│   └── gemini.js      # Gemini API integration
│
├── utils/
│   └── fallback.js    # Fallback logic between models
│
├── index.js           # Main terminal interface
├── .env               # API keys (not committed)
├── package.json
└── README.md


## Setup Instructions

###  Clone the Repository

```bash
git clone <your-repo-url>
cd project
```

---

### 2️⃣ Install Dependencies

```bash
npm install
```

---

### 3️⃣ Add Environment Variables

Create a `.env` file in the root directory:

```env
GROQ_API_KEY=your_groq_api_key
GEMINI_API_KEY=your_gemini_api_key
```

---

### 4️⃣ Run the Application

```bash
node index.js
```

---

##  Usage

### Available Commands

| Command   | Description             |
| --------- | ----------------------- |
| `/groq`   | Switch to Groq model    |
| `/gemini` | Switch to Gemini model  |
| `/help`   | Show available commands |
| `/exit`   | Exit chatbot            |

---

### Example

```
AI Terminal Chat Started

You: Hello
AI: Hi! How can I help you?

You: /gemini
Using Gemini Model

You: Explain AI
AI: Artificial Intelligence is...
```

---

##  Fallback System

If the selected model fails:

1. Primary model is called
2. If it fails → fallback model is triggered
3. User still receives a response

Example:

```
Primary Model Failed.
Switching to Gemini...
Response Generated Successfully.
```


##  Error Handling

The system handles:

* Invalid API keys
* Network failures
* API downtime
* Empty inputs
* Unexpected API responses



##  Testing

Make sure to test:

* Model switching
* API failure scenarios
* Empty input handling
* Invalid commands


##  Future Improvements

*  Streaming responses (real-time typing)
*  Conversation memory
*  Web-based UI (React + Node)
*  Chat history persistence
*  Advanced CLI UI (menus, animations)


##  Tech Stack

* Node.js
* Axios
* dotenv
* readline
* chalk

---

##  Notes

* Do not commit `.env` file
* Ensure API keys are valid
* Use updated model names for Gemini

---

##  Acknowledgements

* Groq API
* Google Gemini API

---

## Contact

For any issues or improvements, feel free to open an issue or contribute.


