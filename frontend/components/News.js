import React from "react";
import axios from "axios";
import "../styles/News.module.css";
import { useState, useEffect } from "react";

export default function News() {
  const [news, setNews] = useState([]);
  const [dataLoaded, setDataLoaded] = useState(false);

  const baseURL = "https://api.hugearns.com/v1/news";
  useEffect(() => {
    axios.get(baseURL).then((response) => {
      setNews(response.data);
      setDataLoaded(true);
    });
  }, []);

  if (!dataLoaded) {
    return null;
  }

  const arrayOfNews = [
    {
      id: "0",
      name: "COYO",
      link: "https/hugearns.com/work/0",
    },

    {
      id: "1",
      name: "IZISOUP",
      link: "https/hugearns.com/work/1",
    },

    {
      id: "2",
      name: "EASYLITE",
      link: "https/hugearns.com/work/2",
    },
  ];

  return (
    <>
      <section>
        <div className="hidden  lg:block bg-kuning border-y-2 w-screen border-y-white h-7 text-black overflow-x-hidden">
          <div className="relative w-full  ">
            <div className="flex absolute left-0 animate-marquee-infinite">
              <div className="flex w-screen justify-around">
                {news.data.map((item) => (
                  <a href={item.link}>
                    <span className="hover:text-blue-500">{item.news}</span>
                  </a>
                ))}
                
                <a href="/work">
                <button
                  type="button"
                  className="flex text-xs text-white bg-blue-900 focus:outline-none hover:bg-yellow-300 focus:ring-4 focus:ring-gray-200 font-medium rounded-full px-5 py-0.5  mb-1 dark:bg-gray-800 dark:text-black dark:border-gray-600 dark:hover:bg-gray-700 my-1 dark:hover:border-gray-600 dark:focus:ring-gray-700"
                >
                  NEW Project! New Product Launch! Learn More
                  <svg
                    aria-hidden="true"
                    className="w-4 h-4 ml-2 -mr-1"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
                </a>
              </div>
            </div>
            <div className="flex absolute left-0 animate-marquee-infinite2"></div>
          </div>
        </div>
      </section>
    </>
  );
}
