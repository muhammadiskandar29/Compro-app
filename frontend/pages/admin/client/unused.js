import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
// import { cookies } from "next/headers";

import Layout from "../../../components/DashboardLayouts";
import axios from "axios";
export default function IDNews(params) {
  const router = useRouter();
  const { id } = router.query;

  const [news, setNews] = useState("");
  const [link, setLink] = useState("");

  const getData = async (id) => {
    const { data } = await axios.get(`${process.env.dev}/news/${id}`);
    setNews(data?.news);
    setLink(data.link);
  };

  const saveNews = async (e) => {
    e.preventDefault();
    try {
      await axios.patch(`${process.env.dev}/news/${id}`, { news, link });
    } catch (error) {}
  };

  useEffect(() => {
    if (id !== undefined) {
      axios.get(`${process.env.dev}/news/${id}`).then((res) => {
        let data = res.data;
        setNews(data?.news);
        setLink(data.link);
      });
    }
  }, [id]);
  return (
    <Layout>
      <div className="p-4 sm:ml-64">
        <div className="p-4 border-2 border-gray-200 border-dashed rounded-lg dark:border-gray-700">
          <div className="relative overflow-x-auto  sm:rounded-lg">
            <form onSubmit={saveNews}>
              <div className="sm:col-span-2">
                <label
                  htmlFor="news"
                  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                >
                  News
                </label>
                <input
                  type="text"
                  name="news"
                  id="news"
                  value={news}
                  onChange={(e) => setNews(e.target.value)}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                  placeholder="Type News"
                  required=""
                />
              </div>

              <div className="pt-4 sm:col-span-2">
                <label
                  htmlFor="news"
                  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                >
                  Link
                </label>
                <input
                  type="text"
                  name="link"
                  id="link"
                  value={link}
                  onChange={(e) => setLink(e.target.value)}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                  placeholder="Type Link"
                  required=""
                />
              </div>

              <button
                type="submit"
                className="mt-4 right-0 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
}
