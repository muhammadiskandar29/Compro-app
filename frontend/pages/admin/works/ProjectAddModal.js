// "use client";
import axios from "axios";
import React from "react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ProjectAddModal({ handleRefetch }) {
  const [token, setToken] = useState(null);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [client, setClient] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [cover, setCover] = useState("");
  const [brief, setBrief] = useState("");
  const [mission, setMission] = useState("");
  const [images, setImages] = useState("");
  const [coverInfo, setCoverInfo] = useState("");
  const [imagesInfo, setImagesInfo] = useState("");
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);
  const addProject = {
    title: title,
    cover: coverInfo ? coverInfo : "",
    date: date,
    client: client,
    location: location,
    category: category,
    brief: brief,
    mission: mission,
    images: imagesInfo ? imagesInfo : [],
  };

  const [modal, setModal] = useState();
  useEffect(() => {
    const $targetEl = document.getElementById("modalAddProject");

    setModal(new Modal($targetEl));
  }, []);

  const router = useRouter();
  const handleAddProject = async (e) => {
    e.preventDefault();
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const resp = await axios.post(
        `https://api.hugearns.com/v1/project`,
        addProject,
        { headers }
      );
      setTitle("");
      setDate("");
      setClient("");
      setLocation("");
      setCategory("");
      setBrief("");
      setMission("");
      setCover(coverInfo);
      setImages(imagesInfo);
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

  const handleImages = async (e) => {
    e.preventDefault();
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const formData = new FormData();

      // Loop melalui setiap file dan tambahkan ke FormData
      for (let i = 0; i < e.target.files.length; i++) {
        formData.append("files", e.target.files[i]);
      }

      const resp = await axios.post(
        "https://api.hugearns.com/v1/upload/",
        formData,
        { headers }
      );

      // Simpan informasi gambar proyek setelah berhasil diunggah
      setImagesInfo(resp.data.assets_id);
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
        Tambah Project
      </button>
      <div
        id="modalAddProject"
        tabIndex={-1}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 hidden w-full p-4 overflow-x-hidden overflow-y-auto md:inset-0 h-[calc(100%-1rem)] max-h-full"
      >
        <div className="relative p-2 w-full max-w-5xl max-h-full">
          {/* Modal content */}
          <div className="relative bg-white rounded-lg shadow dark:bg-gray-700">
            {/* Modal header */}
            <div className="flex  p-5 border-b rounded-t dark:border-gray-600">
              <h4 className="absolute text-xl align-center font-semibold text-gray-900 lg:text-2xl dark:text-white">
                Tambah Project
              </h4>
              <button
                onClick={handleCloseAdd}
                type="button"
                className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center dark:hover:bg-gray-600 dark:hover:text-white"
              >
                <svg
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
              </button>
            </div>
            {/* Modal body */}
            <div className="py-2 px-4 mx-auto max-w-[60rem] lg:py-4 rounded-lg">
              <form action="#" onSubmit={handleAddProject}>
                <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="title"
                      className="block mb-0.5 text-sm font-medium text-gray-900 dark:text-white"
                    >
                      Project Name
                    </label>
                    <input
                      type="text"
                      name="title"
                      id="title"
                      value={title ? title : ""}
                      onChange={(e) => {
                        setTitle(e.target.value);
                      }}
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                      placeholder="Type project name"
                      required
                    />
                  </div>
                  <div className="w-full">
                    <label
                      htmlFor="date"
                      className="block mb-0.5 text-sm font-medium text-gray-900 dark:text-white"
                    >
                      Date
                    </label>
                    <input
                      type="date"
                      name="date"
                      id="date"
                      value={date ? date : ""}
                      onChange={(e) => {
                        setDate(e.target.value);
                      }}
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                      placeholder="-"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="client"
                      className="block mb-0.5 text-sm font-medium text-gray-900 dark:text-white"
                    >
                      Client
                    </label>
                    <input
                      type="text"
                      name="client"
                      id="client"
                      value={client ? client : ""}
                      onChange={(e) => {
                        setClient(e.target.value);
                      }}
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                      placeholder=" example :  coca - cola "
                      required
                    />
                  </div>
                  <div className="w-full">
                    <label
                      htmlFor="location"
                      className="block mb-0.5 text-sm font-medium text-gray-900 dark:text-white"
                    >
                      Location
                    </label>
                    <input
                      type="text"
                      name="location"
                      id="location"
                      value={location ? location : ""}
                      onChange={(e) => {
                        setLocation(e.target.value);
                      }}
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                      placeholder="Type project category"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="category"
                      className="block mb-0.5 text-sm font-medium text-gray-900 dark:text-white"
                    >
                      Category
                    </label>
                    <input
                      type="text"
                      name="category"
                      id="category"
                      value={category ? category : ""}
                      onChange={(e) => {
                        setCategory(e.target.value);
                      }}
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                      placeholder="Type project tag"
                      required
                    />
                  </div>
                  <div>
                    <label
                      className="block mb-0.5 text-sm font-medium text-gray-900 dark:text-white"
                      htmlFor="file_input"
                    >
                      Upload Image Cover (Recommended Image Size 1024x576px)
                    </label>
                    <input
                      className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400"
                      id="cover"
                      name="cover"
                      onChange={handleCover}
                      type="file"
                    />
                  </div>
                  <div>
                    <label
                      className="block mb-0.5 text-sm font-medium text-gray-900 dark:text-white"
                      htmlFor="file_input"
                    >
                      Upload Images Project (Recommended Image Size 1024x576px)
                    </label>
                    <input
                      className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400"
                      id="images"
                      name="images"
                      onChange={handleImages}
                      type="file"
                      multiple
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="location"
                      className="block mb-0.5 text-sm font-medium text-gray-900 dark:text-white"
                    >
                      Brief
                    </label>
                    <textarea
                      type="textarea"
                      name="brief"
                      id="brief"
                      onChange={(e) => {
                        setBrief(e.target.value);
                      }}
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                      placeholder="Type Brief"
                      required
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="category"
                      className="block mb-0.5 text-sm font-medium text-gray-900 dark:text-white"
                    >
                      Mission
                    </label>
                    <textarea
                      type="textarea"
                      name="mission"
                      id="mission"
                      value={mission ? mission : ""}
                      onChange={(e) => {
                        setMission(e.target.value);
                      }}
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                      placeholder="Type project tag"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-2 mx-auto justify-center">
                  <button
                    type="submit"
                    className=" w-[7rem] py-2 mt-4 mb-2 sm:mt-6 text-sm font-medium text-center text-white bg-blue-700 rounded-lg focus:ring-4 focus:ring-blue-200 dark:focus:ring-primary-900 hover:bg-primary-800"
                  >
                    Add project
                  </button>
                  <button
                    type="button"
                    onClick={handleCloseAdd}
                    className=" w-[7rem]  py-2 mt-4 mb-2 sm:mt-6 text-sm font-medium text-center text-white bg-gray-700 rounded-lg focus:ring-4 focus:ring-blue-200 dark:focus:ring-primary-900 hover:bg-primary-800"
                  >
                    Close
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
