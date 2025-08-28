
# ASK-AI

## A Powerful AI Chat Application Built with Ollama and React

ASK-AI is a modern, user-friendly chatbot application built using the cutting-edge Ollama API for powerful AI interactions and a sleek React frontend powered by Vite. 

**Features:**

* **Real-time Conversation:** Engage in natural and dynamic conversations with our advanced AI model.
* **Customizable Interface:**  Tailor the chat experience to your preferences with a clean, modern design.
* **Seamless Integration:** Easily integrate ASK-AI into existing workflows or applications.
* **Client (Frontend):**  The React application responsible for the user interface and interaction. 
* **Server (Backend):** The Node.js server that handles API requests to Ollama and communication with the frontend.


### Getting Started

1. **Clone the repository:**
 ```
git clone git@github.com:Jozewski/AskAI.git
 ```  

2. **Navigate to the project directory:**

   * cd ASKAI



### Client Setup:

3.  Create a `.env` file in the `client` directory with the following environment variables. **Be sure to provide your own connection strings and API endpoints as needed:**
   ```
   VITE_PORT=3000
   VITE_OLLAMA_API_URL=YOUR_OLLAMA_API_URL_HERE
   ```

4. Navigate to the `client` directory and run:
   
   npm install  # Install project dependencies
   npm run dev  # Start development server (usually at http://localhost:3000)
   


### Server Setup:

5. Create a `.env` file in the `server` directory with the following environment variables. **Be sure to provide your own connection strings and API endpoints as needed:**

   ```
   EXPRESS_PORT=8000
   MONGODB_URL=YOUR_MONGODB_CONNECTION_STRING_HERE
   OLLAMA_API=YOUR_OLLAMA_API_URL_HERE

   ```
  

6. Navigate to the `server` directory and run:
   
   npm install  # Install project dependencies
   npm run dev  # Start development server (usually at http://localhost:8000) 


## Development Workflow

* **Frontend:** Make changes to your React components in the `client` directory, then refresh your browser to see the updated UI.
* **Backend:** Modify backend logic and API routes in the `server` directory.  Restart the server after making significant changes.




## Author
Joanne Liszewski

## Notes

- https://msty.app/
- https://ollama.com/
- https://vite.dev/
- http://localhost:11434/api/generate
- https://www.npmjs.com/package/react-markdown/v/8.0.6
- https://flowbite.com/docs/components/forms/
- https://www.youtube.com/watch?v=5U_lOjfZiXg
- https://github.com/open-webui/open-webui
- https://stackedit.io/app


### Additional Notes:

* **Configuration:** You can customize various aspects of ASK-AI by modifying environment variables or configuration files within both repositories. 
* **Connection Strings:** Remember to replace placeholder values with your actual MongoDB connection string and Ollama API endpoint URL in your `.env` files for both the client and the server.