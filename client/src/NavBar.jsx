import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <>
      <nav className="bg-gray-800 dark:bg-gray-800 antialiased">
        <div className="max-w-screen-xl px-4 mx-auto 2xl:px-0 py-4">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="eagle-lake-regular self-center text-6xl font-bold whitespace-nowrap text-purple-700 hover:text-yellow-300 dark:text-purple-700 dark:hover:text-yellow-300 hidden sm:inline-flex items-center justify-center text-purple-700 bg-primary-700 hover:bg-primary-800 focus:ring-4 focus:ring-primary-300 font-bold rounded-lg px-3 py-1.5 mr-2 dark:bg-primary-600 dark:hover:bg-primary-700 focus:outline-none dark:focus:ring-primary-800"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="purple"
                viewBox="0 0 24 24"
                strokeWidth="1.25"
                stroke="yellow"
                className="size-10"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"
                />
              </svg>
              Ask AI
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="purple"
                viewBox="0 0 24 24"
                strokeWidth="1.25"
                stroke="yellow"
                className="size-10"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"
                />
              </svg>
            </Link>
            <div className="flex items-center space-x-8">
              <div className="shrink-0"></div>

              <div>
                <ul className="hidden lg:flex items-center justify-start gap-4 md:gap-6 py-3 sm:justify-center">
                  <li>
                    <Link
                      to="/messages"
                      className="eagle-lake-regular self-center text-5xl font-bold whitespace-nowrap text-purple-700 hover:text-yellow-300 dark:text-purple-700 dark:hover:text-yellow-300 hidden sm:inline-flex items-center justify-center text-purple-700 bg-primary-700 hover:bg-primary-800 focus:ring-4 focus:ring-primary-300 font-bold rounded-lg px-3 py-1.5 mr-2 dark:bg-primary-600 dark:hover:bg-primary-700 focus:outline-none dark:focus:ring-primary-800"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        height="40px"
                        viewBox="0 -960 960 960"
                        width="40px"
                       fill="purple"
                      >
                        <path d="m795.67-137.67 28-28-75-75v-112h-40v128l87 87Zm-67 97q-79.67 0-135.84-56.5-56.16-56.5-56.16-134.83 0-79.67 56.16-136.17 56.17-56.5 135.84-56.5 79 0 135.5 56.5T920.67-232q0 78.33-56.5 134.83-56.5 56.5-135.5 56.5ZM280-613.33h400V-680H280v66.67ZM495.67-120h-309q-27.67 0-47.17-19.5T120-186.67v-586.66q0-27.67 19.5-47.17t47.17-19.5h586.66q27.67 0 47.17 19.5t19.5 47.17v308.66q-26.33-13.33-54.17-19.66-27.83-6.34-57.16-6.34-13 0-24.84 1.17-11.83 1.17-23.83 3.83v-27.66H280v66.66h311q-30 17.67-53.83 43.34-23.84 25.66-39.5 56.66H280V-280h195q-2.67 12-3.83 23.83-1.17 11.84-1.17 24.84 0 30.33 6 57.16 6 26.84 19.67 54.17Z" />
                      </svg>
                      Response History
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        height="40px"
                        viewBox="0 -960 960 960"
                        width="40px"
                        fill="purple"
                      >
                        <path d="m795.67-137.67 28-28-75-75v-112h-40v128l87 87Zm-67 97q-79.67 0-135.84-56.5-56.16-56.5-56.16-134.83 0-79.67 56.16-136.17 56.17-56.5 135.84-56.5 79 0 135.5 56.5T920.67-232q0 78.33-56.5 134.83-56.5 56.5-135.5 56.5ZM280-613.33h400V-680H280v66.67ZM495.67-120h-309q-27.67 0-47.17-19.5T120-186.67v-586.66q0-27.67 19.5-47.17t47.17-19.5h586.66q27.67 0 47.17 19.5t19.5 47.17v308.66q-26.33-13.33-54.17-19.66-27.83-6.34-57.16-6.34-13 0-24.84 1.17-11.83 1.17-23.83 3.83v-27.66H280v66.66h311q-30 17.67-53.83 43.34-23.84 25.66-39.5 56.66H280V-280h195q-2.67 12-3.83 23.83-1.17 11.84-1.17 24.84 0 30.33 6 57.16 6 26.84 19.67 54.17Z" />
                      </svg>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default NavBar;
