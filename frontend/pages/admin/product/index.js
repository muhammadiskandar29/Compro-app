import React, { useState, useEffect } from "react";
import Layout from "../../../components/DashboardLayouts";
import axios from "axios";
import ProductAddModal from "./ProductAddModal";
import EditModal from "./ProductEdit";
import DeleteModal from "./ProductDelete";
import { useRouter } from "next/router";

export default function Product() {
  const [token, setToken] = useState(null);
  const { push } = useRouter();
  const [post, setPost] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const baseURL = `https://api.hugearns.com/v1/product?limit=1000&page=${pageNumber}`;

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken) {
      setToken(storedToken);
    } else {
      push("../login");
    }
    getProduct();
  }, [pageNumber]);

  const getProduct = () => {
    axios
      .get(baseURL, {
        headers: {
          "Cache-Control": "no-cache",
          Pragma: "no-cache",
          Expires: "0",
        },
      })
      .then((res) => {
        setPost(res.data);
      })
      .catch((err) => {
        console.error("Error fetching products: ", err);
      });
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  if (!post) return null;

  const filteredData = post.data.filter((e) => {
    return e.title.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <Layout title="Products">
      <div className="p-4 sm:ml-36">
        <div className="pt-10 pl-4">
          <div className="flex">
            <div className="font-extrabold text-2xl pr-4 text-gray-700">
              Product
            </div>
            <div className="pt-2">
              <ProductAddModal handleRefetch={getProduct}></ProductAddModal>
            </div>
            <div className="ml-auto pt-2">
              <label id="searchclient" className="relative block">
                <svg
                  className="absolute mt-1.5 ml-2"
                  width="23"
                  height="23"
                  viewBox="0 0 23 23"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18.5304 17.4698C18.2375 17.1769 17.7626 17.1769 17.4697 17.4698C17.1768 17.7626 17.1768 18.2375 17.4697 18.5304L18.5304 17.4698ZM21.4696 22.5304C21.7625 22.8233 22.2374 22.8233 22.5303 22.5304C22.8232 22.2375 22.8232 21.7626 22.5303 21.4697L21.4696 22.5304ZM17.4697 18.5304L21.4696 22.5304L22.5303 21.4697L18.5304 17.4698L17.4697 18.5304ZM10 18.25C5.44365 18.25 1.75 14.5563 1.75 10H0.25C0.25 15.3848 4.61522 19.75 10 19.75V18.25ZM18.25 10C18.25 14.5563 14.5563 18.25 10 18.25V19.75C15.3848 19.75 19.75 15.3848 19.75 10H18.25ZM10 1.75C14.5563 1.75 18.25 5.44365 18.25 10H19.75C19.75 4.61522 15.3848 0.25 10 0.25V1.75ZM10 0.25C4.61522 0.25 0.25 4.61522 0.25 10H1.75C1.75 5.44365 5.44365 1.75 10 1.75V0.25Z"
                    fill="#3B3C3D"
                  />
                </svg>
                <input
                  className="border-2 rounded-full text-xs p-1 pl-8"
                  placeholder="Search product here"
                  value={searchTerm}
                  onChange={handleSearchChange}
                />
              </label>
            </div>
          </div>

          <div className="mt-3 relative overflow-x-auto shadow-md rounded-t-lg">
            <table className="w-full text-left table-auto">
              <thead className="bg-gray-200">
                <tr className="text-xs font-thin text-sky-700">
                  <th scope="col" className="pl-2 py-2 font-medium">
                    No.
                  </th>
                  <th scope="col" className="font-medium">
                    Cover
                  </th>
                  <th scope="col" className="font-medium">
                    Product Name
                  </th>
                  <th scope="col" className="font-medium">
                    Category
                  </th>
                  <th scope="col" className="font-medium">
                    Tag
                  </th>
                  <th scope="col" className="font-medium">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((e, index) => (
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
                        src={`https://api.hugearns.com/v1/file/${e.cover}`}
                        className="h-12"
                        alt="Cover"
                      />
                    </th>
                    <td>{e.title}</td>
                    <td>{e.category}</td>
                    <td>{e.tag}</td>

                    <td className="flex items-center">
                      <div className="py-7">
                        <EditModal handleRefetch={getProduct} data={e} />
                      </div>
                      <div className="">
                        <DeleteModal handleRefetch={getProduct} data={e} />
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
              onClick={() => setPageNumber((prev) => prev - 1)}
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
                onClick={() => setPageNumber(index + 1)}
              >
                {index + 1}
              </button>
            ))}

            <button
              href="#"
              className={`px-1 py-1 ml-0 leading-tight text-gray-500 bg-slate-300 border border-gray-300 rounded-sm hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white ${
                pageNumber == post.meta.total_page ? "hidden" : "block"
              }`}
              onClick={() => setPageNumber((prev) => prev + 1)}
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

