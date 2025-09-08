import React from "react";
import Layout from "../../../components/DashboardLayouts";
import { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/router";

export default function User(params) {
  const { push } = useRouter();
  const [token, setToken] = useState(null);
  const [post, setPost] = useState(null);
  const [pageNumber, setPagenumber] = useState(1);
  const baseURL = `https://api.hugearns.com/v1/user?page=${pageNumber}`;
  const [user, setUser] = useState([]);
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken) {
      setToken(storedToken);
    }
    if (!storedToken) {
      push("../login");
    }
  }, []);

  const getUser = () => {
    axios
      .get(`${process.env.dev}/user`, {
        headers: {
          "Cache-Control": "no-cache",
          Pragma: "no-cache",
          Expires: "0",
        },
      })
      .then((res) => {
        setUser(res.data);
      })
      .catch((err) => {});
  };

  useEffect(() => {
    const headers = { Authorization: `Bearer ${token}` };

    axios
      .get(baseURL, { headers })
      .then((response) => {
        setPost(response.data);
      })
      .catch((error) => {});

    getUser();
  }, [token, pageNumber]);

  if (!post) return null;

  function handleClick(index) {
    setPagenumber(index);
  }
  function handleClickNext(index) {
    setPagenumber(index + 1);
  }
  function handleClickPrev(index) {
    setPagenumber(index - 1);
  }
  return (
    <Layout title="User">
      <div className="p-4 sm:ml-36">
        <div className="pt-10 pl-4">
          <div className="flex">
            <div className="font-extrabold text-2xl pr-4 text-gray-700">
              User
            </div>
            <div className="pt-2">
              {/* <AddModal handleRefetch={getUser}></AddModal> */}
            </div>
            
          </div>

          <div className="mt-3 relative overflow-x-auto shadow-md sm:rounded-lg">
            <table className="w-full text-left table-auto">
              <thead className="bg-gray-200">
                <tr className="text-xs font-thin text-sky-700">
                  <th scope="col" className="pl-2 py-2 font-medium">
                    No.
                  </th>
                  <th scope="col" className="pl-4 font-medium">
                    Username
                  </th>
                  <th scope="col" className="font-medium">
                    Email
                  </th>
                  <th scope="col" className="font-medium">
                    Role
                  </th>
                  {/* <th scope="col" className="font-medium">
                    Action
                  </th> */}
                </tr>
              </thead>
              <tbody>
                {post.data.map((e, index) => (
                  <tr
                    key={e.id}
                    className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
                  >
                    <td className="w-4 p-4 text-center">{index + 1}</td>
                    <th
                      scope="row"
                      className="pl-4 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                    >
                      {e.username}
                    </th>
                    <td className="py-4">{e.email}</td>
                    <td className="py-4">{e.role}</td>

                    {/* <td className="flex py-4 items-center">
                      <div>
                        <EditModal handleRefetch={getUser} data={e} />
                      </div>
                      <div>
                        <DeleteModal handleRefetch={getUser} data={e} />
                      </div>
                    </td> */}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <nav
            className="flex items-center justify-center pt-4 pl-2 pr-2 pb-3"
            aria-label="Table navigation"
          >
            <button
              href="#"
              className={`px-1 py-1 ml-0 leading-tight text-gray-500 bg-slate-300 border border-gray-300 rounded-sm hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white ${
                pageNumber == 1 ? "hidden" : "block"
              }`}
              onClick={() => handleClickPrev(pageNumber)}
            >
              <span className="sr-only">Previous</span>
              <svg
                className="w-5 h-5"
                aria-hidden="true"
                fill="#FFFFFF"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {Array.from({ length: post.meta.total_page }).map((_, index) => (
              <button
                key={index}
                className={`px-2.5 py-1.5 text-xs mx-1 font-bold rounded-sm leading-tight text-gray-500 bg-white border border-blue-700 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white ${
                  pageNumber == index + 1 ? "bg-gray-50" : "bg-white"
                }`}
                onClick={() => handleClick(index + 1)}
              >
                {index + 1}
              </button>
            ))}

            <button
              href="#"
              className={`px-1 py-1 ml-0 leading-tight text-gray-500 bg-slate-300 border border-gray-300 rounded-sm hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white ${
                pageNumber == post.meta.total_page ? "hidden" : "block"
              }`}
              onClick={() => handleClickNext(pageNumber)}
            >
              <span className="sr-only">Next</span>
              <svg
                className="w-5 h-5"
                aria-hidden="true"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </nav>
        </div>
      </div>
    </Layout>
  );
}
