// "use client";
import axios from "axios";
import React from "react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ProductAddModal({ handleRefetch }) {
  const [token, setToken] = useState("");
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [cover, setCover] = useState("");
  const [images, setImages] = useState("");
  const [coverInfo, setCoverInfo] = useState("");
  const [imagesInfo, setImagesInfo] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("0");
  const [tag, setTag] = useState("");
  const [weight, setWeight] = useState("0");
  const [link, setLink] = useState("");
  const [description, setDescription] = useState("");
  const [recommended, setRecommended] = useState(false); // State for checkbox
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  const addProduct = {
    title: title,
    description: description,
    condition: condition,
    link: link,
    tag: recommended ? `${tag}, Recommended` : tag, // Concatenate ", Recommended" to tag if checkbox is checked
    price: price,
    category: category,
    cover: coverInfo ? coverInfo : "",
    images: imagesInfo ? imagesInfo : [],
    weight: weight,
  };

  const [modal, setModal] = useState();
  useEffect(() => {
    const $targetEl = document.getElementById("modalAddProduct");

    setModal(new Modal($targetEl));
  }, []);

  const router = useRouter();
  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const resp = await axios.post(
        `https://api.hugearns.com/v1/product`,
        addProduct,
        { headers }
      );
      setTitle("");
      setDescription("");
      setCondition("");
      setLink("");
      setTag("");
      setPrice("");
      setCategory("");
      setCover(coverInfo);
      setWeight("");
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
        "https://api.hugearns.com/v1/upload",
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
        Tambah Product
      </button>
      <div
        id="modalAddProduct"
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
                Tambah Product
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
              <form action="#" onSubmit={handleAddProduct}>
                <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="title"
                      className="block mb-0.5 text-sm font-medium text-gray-900 dark:text-white"
                    >
                      Product Name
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
                      placeholder="Type product name"
                      required
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="price"
                      className="block mb-0.5 text-sm font-medium text-gray-900 dark:text-white"
                    >
                      Price
                    </label>
                    <input
                      type="text"
                      name="price"
                      id="price"
                      value={price ? price : ""}
                      onChange={(e) => {
                        setPrice(e.target.value);
                      }}
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="weight"
                      className="block mb-0.5 text-sm font-medium text-gray-900 dark:text-white"
                    >
                      Weight "kg"
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      name="weight"
                      id="weight"
                      value={weight ? weight : ""}
                      onChange={(e) => {
                        setWeight(e.target.value);
                      }}
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                      placeholder=" example :  5.0 Kg"
                      required
                    />
                  </div>
                  <div className="w-full">
  <label
    htmlFor="category"
    className="block mb-0.5 text-sm font-medium text-gray-900 dark:text-white"
  >
    Category
  </label>
  <select
    name="category"
    id="category"
    value={category ? category : ""}
    onChange={(e) => {
      setCategory(e.target.value);
    }}
    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
    required
  >
    <option value="">Select category</option>
    <option value="Leather">Leather</option>
    <option value="Pottery">Pottery</option>
    <option value="Wooden">Wooden</option>
    <option value="Packages">Packages</option>
    <option value="Tailored">Tailored</option>
    <option value="Printing">Printing</option>
    <option value="Harmless">Harmless</option>
  </select>
</div>
                  <div>
                    <label
                      htmlFor="Tag"
                      className="block mb-0.5 text-sm font-medium text-gray-900 dark:text-white"
                    >
                      Tag
                    </label>
                    <input
                      type="text"
                      name="tag"
                      id="tag"
                      value={tag ? tag : ""}
                      onChange={(e) => {
                        setTag(e.target.value);
                      }}
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                      placeholder="Type product tag"
                      required
                    />
                     <input
                      type="checkbox"
                      id="recommended"
                      checked={recommended}
                      onChange={(e) => setRecommended(e.target.checked)}
                    />
                    <label htmlFor="recommended">Recommended</label>
                  </div>
                  <div>
                    <label
                      htmlFor="condition"
                      className="block mb-0.5 text-sm font-medium text-gray-900 dark:text-white"
                    >
                      Size
                    </label>
                    <input
                      type="text"
                      name="condition"
                      id="condition"
                      value={condition ? condition : ""}
                      onChange={(e) => {
                        setCondition(e.target.value);
                      }}
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                      placeholder={""}
                      required
                    />
                  </div>{" "}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="item-weight"
                      className="block mb-0.5 text-sm font-medium text-gray-900 dark:text-white"
                    >
                      Ship Coverage
                    </label>
                    <input
                      type="text"
                      name="link"
                      id="link"
                      value={link ? link : ""}
                      onChange={(e) => {
                        setLink(e.target.value);
                      }}
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                      
                      required
                    />
                  </div>
                  <div>
                    <label
                      className="block mb-0.5 text-sm font-medium text-gray-900 dark:text-white"
                      htmlFor="file_input"
                    >
                      Upload Image Cover (300x300px)
                    </label>
                    <input
                      className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400"
                      id="cover"
                      name="cover"
                      onChange={handleCover}
                      type="file"
                    />
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-48 p-2 text-sm text-white bg-gray-900 rounded-lg shadow-lg opacity-0 transition-opacity duration-300 tooltip">
          Max size: 2 MB<br />
          Recommended Resolution: 300x300px
        </div>
                  <div>
                    <label
                      className="block mb-0.5 text-sm font-medium text-gray-900 dark:text-white"
                      htmlFor="file_input"
                    >
                      Upload Images Product (Min 2 Images) 
                    </label>
                    <input
                      className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400"
                      id="cover"
                      name="cover"
                      multiple
                      onChange={handleImages}
                      type="file"
                    />
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-48 p-2 text-sm text-white bg-gray-900 rounded-lg shadow-lg opacity-0 transition-opacity duration-300 tooltip">
          Max size: 2 MB<br />
          Recommended Resolution: 300x300px <br />
          Multiple Image (Min 2 Images)
        </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="description"
                      className="block mb-0.5 text-sm font-medium text-gray-900 dark:text-white"
                    >
                      Description
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      value={description ? description : ""}
                      rows={4}
                      onChange={(e) => {
                        setDescription(e.target.value);
                      }}
                      className="block p-1 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                      placeholder="Your description here"
                    />
                  </div>
                </div>
                <div className="flex gap-2 mx-auto justify-center">
                  <button
                    type="submit"
                    className=" w-[7rem] py-2 mt-4 mb-2 sm:mt-6 text-sm font-medium text-center text-white bg-blue-700 rounded-lg focus:ring-4 focus:ring-blue-200 dark:focus:ring-primary-900 hover:bg-primary-800"
                  >
                    Add product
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
