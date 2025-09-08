import "swiper/css";
import NavigationsLogin from "../components/NavigationsLogin";
import { useState, useEffect } from "react";
import axios, { AxiosError } from "axios";
import { useRouter } from "next/router";
import Layout from "../components/Layouts";

export default function login() {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const baseURL = `https://api.hugearns.com/v1/auth/login`;
  const { push } = useRouter();

  const fromLogin = {
    email: email,
    password: password,
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    axios.post(baseURL, fromLogin).then((response) => {
      localStorage.setItem("token", response.data.tokens.access.token);
      if ((response.data.status = "200")) {
        push("/admin/works/");
      } else if (AxiosError) {
        push("/login");
      }
    });
  };
  return (
    <Layout>
      <div className="bg-navy -mt-12">
        <div className="flex flex-col  md:flex-row">
          <div className="basis-2/4">
            <img
              src="./assets/login.png"
              className="w-screen min-h-screen object-cover"
            />
          </div>
          <div className="basis-2/4 m-2 py-2 px-8">
            <div className=" bg-white/10 px-4 mt-16 rounded-xl text-white  ">
              <div className=" md:m-auto lg: text-xl">
                <h2 className="text-center nano:text-xl sm:text-xl md:text-4xl mb-2 lg:text-2xl m-auto nano:pt-4 font-bold">
                  Login to your account <br />
                </h2>
              </div>

              <form
                className="w-full h-auto p-4 m-auto mt-2"
                onSubmit={handleLogin}
              >
                <div className="mb-4">
                  <label
                    htmlFor="email"
                    className="block mb-1 text-sm font-normal text-white-900 dark:text-white"
                  >
                    Email{" "}
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-0.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-sm-light"
                    required=""
                    onChange={(e) => {
                      setEmail(e.target.value);
                    }}
                  />
                </div>
                <div className="mb-2">
                  <label
                    htmlFor="password"
                    className="block mb-1 text-sm font-normal text-white-900 dark:text-white"
                  >
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-0.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-sm-light"
                    required=""
                    onChange={(e) => {
                      setPassword(e.target.value);
                    }}
                  />
                </div>

                <div className="mb-1">
                  <button
                    type="submit"
                    className="text-gray-900 bg-kuning  border-white  border-4 focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 font-medium rounded-lg text-sm px-5 py-1.5 mt-4 mr-2 mb-1 dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700"
                  >
                    <svg
                      width="96"
                      height="29"
                      viewBox="0 0 96 29"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"

                    >
                     <text
                      x="0"
                      y="20"
                      font-family="Arial"
                      font-size="20"
                      fill="black"
                      font-weight="bold"
                    >
                      Login
                    </text>
                      
                      <path
                        d="M92.4034 14.5C92.4032 14.8222 92.3148 15.1385 92.1472 15.4165C91.9796 15.6944 91.7389 15.924 91.4497 16.0815L71.7631 26.797C71.4324 26.9793 71.052 27.0582 70.6736 27.0229C70.2952 26.9876 69.9371 26.8399 69.6481 26.5999C69.3564 26.363 69.1469 26.0445 69.048 25.6877C68.9492 25.3309 68.9658 24.9532 69.0957 24.606L72.476 15.4063H81.2583C81.5056 15.4063 81.7427 15.3108 81.9176 15.1408C82.0925 14.9709 82.1907 14.7404 82.1907 14.5C82.1907 14.2597 82.0925 14.0292 81.9176 13.8592C81.7427 13.6893 81.5056 13.5938 81.2583 13.5938H72.476L69.0957 4.3941C68.968 4.0466 68.9525 3.66949 69.0512 3.31319C69.1499 2.95689 69.3582 2.63836 69.6481 2.40017C69.9381 2.16199 70.2959 2.01549 70.6738 1.98026C71.0518 1.94504 71.4317 2.02276 71.763 2.20304L91.4498 12.9185C91.7389 13.0761 91.9796 13.3057 92.1472 13.5836C92.3148 13.8616 92.4032 14.1779 92.4034 14.5Z"
                        fill="black"
                      />
                    </svg>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
