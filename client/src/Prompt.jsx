import { useState, useEffect } from "react";
import axios from "axios";
import Markdown from "react-markdown";



export const Prompt = () => {
  const [prompt, setPrompt] = useState("");
  const [finalResponse, setFinalResponse] = useState("");
  const [getMessages, setMessages] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await axios.post(
      `${import.meta.env.VITE_SERVER_URL}/messages`,
      {
        model: "gemma2",
        prompt: prompt,
      }
    );
  };

  return (
   <>
    <form onSubmit={handleSubmit}>
        <div className="mx-auto mt-20 w-1/2 mb-4 border border-gray-300 rounded-lg bg-gray-300 dark:bg-gray-300 dark:border-gray-300">
        
            <label
              htmlFor="prompt"
              className="eagle-lake-regular  block mb-2 text-lg font-bold text-purple-700 dark:text-purple-700"
            >
              Welcome to your AI interface.  I am here to help you with any question you may have.  Begin by typing below and we can get started!
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              type="text"
              id="prompt"
              rows="18"
              className="eagle-lake-regular  block w-full px-0 text-lg text-gray-800 bg-gray-200 border-0 dark:bg-gray-200 focus:ring-0 dark:text-gray-800 placeholder-gray-600 dark:placeholder-gray-600"
              placeholder="  Ask me any question ..."
              required
            ></textarea>
          </div>
      
        <button
          type="submit"
          className="ml-120 inline-flex items-center px-5 py-2.5 eagle-lake-regular 
           text-lg font-medium text-center text-white bg-purple-700 rounded-lg focus:ring-4 focus:ring-purple-200 dark:focus:ring-purple-900 hover:bg-purple-800"
        >
          Submit
        </button>
      </form>

      <label
        htmlFor="response"
        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
      ></label>
      {finalResponse.length > 0 && (
        <div className="mx-auto block p-2.5 w-1/2 eagle-lake-regular text-sm text-gray-900 bg-gray-200 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-200 dark:border-gray-600 laceholder-gray-600 dark:placeholder-gray-600 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500">
          <Markdown>{finalResponse}</Markdown>
        </div>
      )}
   </>
  )
}
