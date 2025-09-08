import React from "react";
import Layout from "../../../components/DashboardLayouts";
import { useState, useEffect } from "react";
import axios from "axios";
import ProjectAddModal from "./ProjectAddModal";
import EditModal from "./EditWork";
import DeleteModal from "./DeleteWork";
import { useRouter } from "next/router";

export default function Works(params) {
  const { push } = useRouter();
  const [isSuccess, setIsSuccess] = useState(false);
  const [progress, setProgress] = useState(0);
  const [token, setToken] = useState(null);
  const [post, setPost] = useState(null);
  const [pageNumber, setPagenumber] = useState(1);
  const baseURL = `https://api.hugearns.com/v1/project?page=${pageNumber}`;
  const [project, setProject] = useState([]);
  useEffect(() => {
    const storedToken = localStorage.getItem("token");

    // Menyimpan token ke dalam state
    if (storedToken) {
      setToken(storedToken);
    }
    if (!storedToken) {
      push("../login");
    }
    getProject();
    axios.get(baseURL).then((response) => {
      setPost(response.data);
    });
  }, [pageNumber]);

  const getProject = () => {
    axios
      .get(`https://api.hugearns.com/v1/project`, {
        headers: {
          "Cache-Control": "no-cache",
          Pragma: "no-cache",
          Expires: "0",
        },
      })
      .then((res) => {
        setProject(res.data);
      })
      .catch((err) => {});
  };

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
    <Layout title="Project">
      <div className="p-4 sm:ml-36">
        <div className="pt-10 pl-4">
          <div className="flex">
            <div className="font-extrabold text-2xl pr-4 text-gray-700">
              Project
            </div>
            <div className="pt-2">
              <ProjectAddModal handleRefetch={getProject}></ProjectAddModal>
            </div>
            
          </div>

          <div className="mt-3 relative overflow-x-auto shadow-md rounded-t-lg">
            <table className="w-max text-left table-fixed overflow-x-auto">
              <thead className=" bg-gray-200">
                <tr className="text-xs font-thin text-sky-700">
                  <th scope="col" className="pl-2 py-2 font-medium">
                    No.
                  </th>
                  <th scope="col" className="px-6 font-medium">
                    Cover Project
                  </th>
                  <th scope="col" className="px-6 font-medium">
                    Judul Project
                  </th>
                  <th scope="col" className="px-6 font-medium">
                    Tanggal
                  </th>
                  <th scope="col" className="px-6 font-medium">
                    Client
                  </th>
                  <th scope="col" className="px-6 font-medium">
                    Lokasi
                  </th>
                  <th scope="col" className="px-6 font-medium">
                    Category
                  </th>
                  <th scope="col" className="px-6 font-medium">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {post.data.map((e, index) => (
                  <tr
                    key={e.id}
                    className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
                  >
                    <td className="w-4 p-2 text-center">{index + 1}</td>
                    <th
                      scope="row"
                      className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                    >
                      <img
                        src={"https://api.hugearns.com/v1/file/" + e.cover}
                        className="h-12 "
                      ></img>
                    </th>
                    <td className="px-6 py-4">{e.title}</td>
                    <td className="px-6 py-4">{e.date}</td>
                    <td className="px-6 py-4">{e.client}</td>
                    <td className="px-6 py-4">{e.location}</td>
                    <td className="px-6 py-4">{e.category}</td>

                    <td className="flex px-6 py-7 items-center">
                      <div>
                        <EditModal handleRefetch={getProject} data={e} />
                      </div>
                      <div>
                        <DeleteModal handleRefetch={getProject} data={e} />
                      </div>
                    </td>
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
