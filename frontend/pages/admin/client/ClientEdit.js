// "use client";
import axios from "axios";
import React from "react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Modal } from "flowbite";

export default function ClientEdit({ data, handleRefetch }) {
  const [modalEdit, setModalEdit] = useState();
  const [cover, setCover] = useState("");
  const [existingCover, setExistingCover] = useState("");
  const [token, setToken] = useState(null);
  const [name, setClient] = useState("");
  const [location, setLocation] = useState("");
  const router = useRouter();
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  const editClient = {
    name: name,
    location: location,
    cover: cover,
  };

  const handleEditClient = async (e) => {
    e.preventDefault();
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const resp = await axios.put(
        `https://api.hugearns.com/v1/client/${data?.id}`,
        editClient,
        { headers }
      );
      handleRefetch();
      handleCloseDelete();
    } catch (err) {
      if (!editClient) return null;
    }
  };
  useEffect(() => {
    setClient(data.name);
    setLocation(data.location);
    setCover(data.cover);
    setExistingCover(data.cover);
    const $targetEl = document.getElementById("modalEdit" + data?.id);
    setModalEdit(new Modal($targetEl, options));
  }, []);

  const options = {
    placement: "center",
    backdrop: "dynamic",
    backdropClasses:
      "backdrop bg-gray-900 bg-opacity-50 dark:bg-opacity-80 fixed inset-0 z-40",
    closable: true,
    onHide: () => {
      document.querySelector("[modal-backdrop]") != null
        ? document.querySelector("[modal-backdrop]").remove()
        : null;
    },
    onShow: () => {},
    onToggle: () => {},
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
      setCover(resp.data.assets_id);
    } catch (err) {}
  };

  const handleDeleteModal = () => {
    modalEdit.show();
  };

  const handleCloseDelete = () => {
    modalEdit.hide();
    window.location.reload(false);
  };
  return (
    <>
      <button
        onClick={handleDeleteModal}
        className="block mr-1 text-white bg-gray-100 hover:bg-blue-400 focus:ring-4 focus:outline-none focus:ring-orange-300 font-medium rounded-lg text-sm px-2 py-1 text-center      dark:bg-orange-600 dark:hover:bg-orange-700 dark:focus:ring-orange-800"
        type="button"
      >
        <svg
          width="18"
          height="22"
          viewBox="0 0 15 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M10.9533 1.3255C10.1753 0.876237 9.52642 0.501606 8.97134 0.273468C8.38545 0.0326677 7.80175 -0.089937 7.17957 0.0767765C6.55739 0.24349 6.11319 0.641518 5.7262 1.143C5.35955 1.61811 4.98497 2.26697 4.53575 3.04509L0.660135 9.75775C0.399572 10.2082 0.186727 10.5762 0.079146 10.9713C0.0637773 11.0277 0.0505569 11.0847 0.0396523 11.1426C-0.0475824 11.6056 0.0236035 12.0704 0.113633 12.6583L0.137892 12.8172C0.304077 13.9086 0.441058 14.8081 0.647657 15.4903C0.863728 16.2037 1.19588 16.8212 1.84916 17.1984C2.50243 17.5756 3.20329 17.5545 3.92918 17.3849C4.62324 17.2227 5.47078 16.8916 6.49901 16.4898L6.64875 16.4314C7.20288 16.2154 7.64103 16.0446 7.99839 15.7376C8.35575 15.4305 8.59053 15.0231 8.88747 14.5078L12.763 7.7951C13.2123 7.01701 13.5869 6.36817 13.815 5.81309C14.0558 5.2272 14.1784 4.6435 14.0117 4.02132C13.845 3.39914 13.447 2.95494 12.9455 2.56795C12.4704 2.2013 11.8215 1.82672 11.0434 1.3775L10.9533 1.3255ZM11.063 7.73964L5.43379 4.48964L2.01035 10.4192C1.63739 11.0652 1.54767 11.2401 1.51372 11.4203C1.47976 11.6005 1.49968 11.7961 1.61199 12.5336C1.78923 13.6973 1.91166 14.4889 2.08326 15.0555C2.24902 15.6028 2.41996 15.7959 2.59915 15.8994C2.77835 16.0028 3.03104 16.0543 3.58791 15.9242C4.16439 15.7895 4.91115 15.4998 6.00763 15.0714C6.7024 14.7999 6.88175 14.7194 7.02083 14.5999C7.15992 14.4804 7.26656 14.3152 7.63952 13.6692L11.063 7.73964ZM11.8114 6.4397C12.0924 5.94444 12.2951 5.56531 12.4276 5.24287C12.6046 4.81221 12.6105 4.58756 12.5628 4.40955C12.5151 4.23153 12.3977 4.03993 12.0291 3.75547C11.6432 3.45771 11.0832 3.13255 10.2484 2.65054C9.41352 2.16853 8.85192 1.84613 8.40112 1.66086C7.97046 1.48386 7.74582 1.47797 7.5678 1.52567C7.38978 1.57336 7.19818 1.69079 6.91372 2.05941C6.70074 2.33539 6.47374 2.70048 6.18536 3.19151L11.8114 6.4397Z"
            fill="#59CE8F"
          />
        </svg>
      </button>
      <div
        id={"modalEdit" + data?.id}
        tabIndex={-1}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 hidden w-full p-4 overflow-x-hidden overflow-y-auto md:inset-0 h-[calc(100%-1rem)] max-h-full"
      >
        <div className="relative w-full max-w-2xl max-h-full">
          {/* Modal content */}
          <div className="relative bg-white rounded-lg shadow dark:bg-gray-700">
            {/* Modal header */}
            <div className="flex items-center justify-center p-5 border-b rounded-t dark:border-gray-600">
              <h4 className="absolute text-xl align-center font-semibold text-gray-900 lg:text-2xl dark:text-white">
                Edit Client
              </h4>
              <button
                onClick={handleCloseDelete}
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
            <div className="px-6 py-6 lg:px-8">
              <form
                className="space-y-6"
                onSubmit={handleEditClient}
                action="#"
              >
                <div>
                  <label
                    htmlFor="name"
                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >
                    Client
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    value={name}
                    onChange={(e) => setClient(e.target.value)}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                    placeholder="Type News"
                    required=""
                  />
                </div>
                <div>
                  <label
                    htmlFor="location"
                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >
                    Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    id="location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Type Link"
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                    required=""
                  />
                </div>
                <div>
                  <img
                    className="w-40 h-20"
                    src={"https://api.hugearns.com/v1/file/" + existingCover}
                  ></img>
                  {/* <img src={process.env.server + "/" + existingCover}></img> */}
                  <label
                    className="block mb-0.5 text-sm font-medium text-gray-900 dark:text-white"
                    htmlFor="file_input"
                  >
                    Jangan isi jika tidak ingin merubah cover
                  </label>
                  <input
                    className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400"
                    id="cover"
                    name="cover"
                    onChange={(e) => handleCover(e, setCover)}
                    type="file"
                  />
                </div>
                <div className="flex items-center justify-center text-center align-middle p-6 space-x-2 border-t border-gray-200 rounded-b dark:border-gray-600">
                  <button
                    type="submit"
                    className="text-white relative bg-blue-600 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700"
                  >
                    Change
                  </button>
                  <button
                    onClick={handleCloseDelete}
                    type="button"
                    className="text-gray-500 bg-white hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg border border-gray-200 text-sm font-medium px-5 py-2.5 hover:text-gray-900 focus:z-10 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-500 dark:hover:text-white dark:hover:bg-gray-600"
                  >
                    Close
                  </button>{" "}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
