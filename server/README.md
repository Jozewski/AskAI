# Ollama UI backend - Node and Express

## Getting started

First, create a .env file with the following field:
```
EXPRESS_PORT=8000
MONGODB_URL=mongodb://localhost:27017/ollama-ui
WHITELISTED_DOMAINS=http://localhost:3000
OLLAMA_API=http://localhost:11434/api/generate
```

Then
```
cd server
npm install
npm run dev
```