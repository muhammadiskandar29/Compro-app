// "use client";
import axios from "axios";
import React from "react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ClientAddModal({ handleRefetch }) {
  const [token, setToken] = useState(null);
  const [cover, setCover] = useState("");
  const [coverInfo, setCoverInfo] = useState("");
  const [client, setClient] = useState("");
  const [location, setLocation] = useState("");
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);
  const addClient = {
    cover: coverInfo ? coverInfo : "",
    name: client,
    location: location,
  };
  const options = {
    placement: "center",
    backdrop: "dynamic",
    backdropClasses:
      "bg-gray-900 bg-opacity-50 dark:bg-opacity-80 fixed inset-0 z-40",
    closable: true,
    onHide: () => {
      document.querySelector("[modal-backdrop]") != null
        ? document.querySelector("[modal-backdrop]").remove()
        : null;
    },
    onShow: () => {},
    onToggle: () => {},
  };
  const [modal, setModal] = useState();
  useEffect(() => {
    const $targetEl = document.getElementById("modalAddClient");

    setModal(new Modal($targetEl, options));
  }, []);

  const router = useRouter();
  const handleAddClient = async (e) => {
    e.preventDefault();
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const resp = await axios.post(
        `https://api.hugearns.com/v1/client`,
        addClient,
        { headers }
      );
      setCover(setCoverInfo);
      setLocation("");
      setClient("");
      handleRefetch();
      handleCloseAdd();
    } catch (err) {}
  };
  const handleCover = async (e) => {
    e.preventDefault();
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const formData = new FormData();
      formData.append("files", e.target.files[0]);

      const resp = await axios.post(
        "https://api.hugearns.com/v1/upload/",
        formData,
        { headers }
      );
      setCoverInfo(resp.data.assets_id);
    } catch (err) {}
  };

  const handleShowAdd = () => {
    modal.show();
  };

  const handleCloseAdd = () => {
    modal.hide();
    window.location.reload(false);
  };
  return (
    <>
      <button
        onClick={handleShowAdd}
        className="block text-white p-1 bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-full text-xs px-4 font-thin  text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
        type="button"
      >
        Add Client
      </button>
      <div
        id="modalAddClient"
        tabIndex={-1}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 hidden w-full p-4 overflow-x-hidden overflow-y-auto md:inset-0 h-[calc(100%-1rem)] max-h-full"
      >
        <div className="relative w-full max-w-md max-h-full">
          {/* Modal content */}
          <div className="relative bg-white rounded-lg shadow dark:bg-gray-700">
            <button
              type="button"
              className="absolute top-3 right-2.5 text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center dark:hover:bg-gray-800 dark:hover:text-white"
              onClick={handleCloseAdd}
            >
              <svg
                aria-hidden="true"
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="sr-only">Close modal</span>
            </button>
            <div className="px-6 py-6 lg:px-8">
              <h3 className="mb-4 text-xl font-medium text-gray-900 dark:text-white">
                Tambah Client
              </h3>
              <form className="space-y-6" onSubmit={handleAddClient} action="#">
                <div>
                  <label
                    htmlFor="client"
                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >
                    Client
                  </label>
                  <input
                    type="text"
                    name="client"
                    id="client"
                    onChange={(e) => setClient(e.target.value)}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                    placeholder="Tulis Client"
                    required=""
                  />
                </div>
                <div>
                  <label
                    htmlFor="location"
                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >
                    Lokasi
                  </label>
                  <input
                    type="text"
                    name="location"
                    id="location"
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Tulis Lokasi"
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                    required=""
                  />
                </div>
                <div>
                  <label
                    className="block mb-0.5 text-sm font-medium text-gray-900 dark:text-white"
                    htmlFor="file_input"
                  >
                    Upload Image for Cover Client
                  </label>
                  <input
                    className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400"
                    id="cover"
                    name="cover"
                    onChange={handleCover}
                    type="file"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                >
                  Tambah Client
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
