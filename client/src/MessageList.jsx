/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Spinner from "./Spinner"
import axios from "axios"

const MessageList = ({ messages, setMessages }) => {
  console.log("messages from messagelist", messages);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 3000);
  }, []);

  useEffect(() => {
    const getMessages = async () => {
      const response = await axios.get(
        `${import.meta.env.VITE_SERVER_URL}/messages`
      );
      console.log("response", response);
      setMessages(response.data.messages);
    };
    getMessages();
  }, []);

  useEffect(() => {
   console.log(messages, "messages")
  }, [messages]);



  return (
    <>
      {loading ? (
       <Spinner />
      ) : (
        <section className=" background-color: oklch(0.446 0.043 257.281) py-8 antialiased dark: background-color: oklch(0.446 0.043 257.281) md:py-16">
          <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
            <div className="mx-auto max-w-5xl">
              <div className="gap-4 sm:flex sm:items-center sm:justify-between">
                <svg
                        xmlns="http://www.w3.org/2000/svg"
                        height="200px"
                        viewBox="0 -960 960 960"
                        width="200px"
                       fill="purple"
                      >
                        <path d="m795.67-137.67 28-28-75-75v-112h-40v128l87 87Zm-67 97q-79.67 0-135.84-56.5-56.16-56.5-56.16-134.83 0-79.67 56.16-136.17 56.17-56.5 135.84-56.5 79 0 135.5 56.5T920.67-232q0 78.33-56.5 134.83-56.5 56.5-135.5 56.5ZM280-613.33h400V-680H280v66.67ZM495.67-120h-309q-27.67 0-47.17-19.5T120-186.67v-586.66q0-27.67 19.5-47.17t47.17-19.5h586.66q27.67 0 47.17 19.5t19.5 47.17v308.66q-26.33-13.33-54.17-19.66-27.83-6.34-57.16-6.34-13 0-24.84 1.17-11.83 1.17-23.83 3.83v-27.66H280v66.66h311q-30 17.67-53.83 43.34-23.84 25.66-39.5 56.66H280V-280h195q-2.67 12-3.83 23.83-1.17 11.84-1.17 24.84 0 30.33 6 57.16 6 26.84 19.67 54.17Z" />
                      </svg>
                <h2 className="glow eagle-lake-regular text-xl font-semibold text-gray-50 dark:gray-50 sm:text-2xl">
                  Response History
                </h2>
                <svg 
                        xmlns="http://www.w3.org/2000/svg"
                        height="200px"
                        viewBox="0 -960 960 960"
                        width="200px"
                       fill="purple"
                      >
                        <path d="m795.67-137.67 28-28-75-75v-112h-40v128l87 87Zm-67 97q-79.67 0-135.84-56.5-56.16-56.5-56.16-134.83 0-79.67 56.16-136.17 56.17-56.5 135.84-56.5 79 0 135.5 56.5T920.67-232q0 78.33-56.5 134.83-56.5 56.5-135.5 56.5ZM280-613.33h400V-680H280v66.67ZM495.67-120h-309q-27.67 0-47.17-19.5T120-186.67v-586.66q0-27.67 19.5-47.17t47.17-19.5h586.66q27.67 0 47.17 19.5t19.5 47.17v308.66q-26.33-13.33-54.17-19.66-27.83-6.34-57.16-6.34-13 0-24.84 1.17-11.83 1.17-23.83 3.83v-27.66H280v66.66h311q-30 17.67-53.83 43.34-23.84 25.66-39.5 56.66H280V-280h195q-2.67 12-3.83 23.83-1.17 11.84-1.17 24.84 0 30.33 6 57.16 6 26.84 19.67 54.17Z" />
                      </svg>

                <div className="mt-6 gap-4 space-y-4 sm:mt-0 sm:flex sm:items-center sm:justify-end sm:space-y-0"></div>
              </div>

              <div className="mt-6 flow-root sm:mt-8">
                {messages.map((message) => (
                  <Link key={message.id} to={`/message/${message.id}`}>
                    <div className="divide-y divide-gray-200 dark:divide-gray-700">
                      <div className="flex flex-wrap items-center gap-y-4 py-6">
                        <span className="w-1/2 sm:w-1/4 lg:w-auto lg:flex-1">
                          <span className="eagle-lake-regular text-base font-medium text-white dark:text-white">
                            <br></br>
                          </span>
                          <span className="eagle-lake-regular  text-base font-medium text-gray-50 dark:text-gray-50">
                          <div>
                  <span className="inline-block rounded bg-purple-800 px-2.5 py-0.5 text-xs font-medium text-purple-300 dark:bg-purple-800 dark:text-purple-300 md:mb-0"> Question : </span>
                </div>

                          <div>{message.prompt}</div>
                          <br></br>
                          <div>
                  <span className="inline-block rounded bg-yellow-500 px-2.5 py-0.5 text-xs font-medium text-yellow-900 dark:bg-yellow-500 dark:text-yellow-300 md:mb-0"> Answer : </span>
                </div>

                            <div>{message.message}</div>
                          </span>
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
};
export default MessageList;
