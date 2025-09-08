// "use client";
import axios from "axios";
import React from "react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Modal } from "flowbite";

export default function ProductEdit({ data, handleRefetch }) {
  const [modalEdit, setModalEdit] = useState();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [cover, setCover] = useState("");
  const [existingCover, setExistingCover] = useState("");
  const [images, setImages] = useState("");
  const [existingImages, setExistingImages] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");
  const [tag, setTag] = useState("");
  const [weight, setWeight] = useState("");
  const [link, setLink] = useState("");
  const [description, setDescriptionription] = useState("");
  const [token, setToken] = useState(null);
  const router = useRouter();
  const [isChecked, setIsChecked] = useState(true); // Initialize isChecked with a default value of false

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);
  const editProduct = {
    title: title,
    price: price,
    cover: cover,
    images: images || [],
    category: category,
    condition: condition,
    tag: isChecked ? `${tag}, Recommended` : tag,
    weight: weight,
    link: link,
    description: description,
  };

  const handleEditProduct = async (e) => {
    e.preventDefault();
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const resp = await axios.put(
        `https://api.hugearns.com/v1/product/${data?.id}`,
        editProduct,
        { headers }
      );
      handleRefetch();
      handleCloseDelete();
    } catch (err) {
      if (!editProduct) return null;
    }
  };

  useEffect(() => {
    setCover(data.cover);
    setImages(data.images);
    setTitle(data.title);
    setPrice(data.price);
    setCategory(data.category);
    setCondition(data.condition); //untuk size
    setTag(data.tag);
    setWeight(data.weight);
    setLink(data.link); //untuk ship coverage
    setDescriptionription(data.description);
    setExistingCover(data.cover);
    setExistingImages(data.images);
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
      setImages(resp.data.assets_id);
    } catch (err) {}
  };

  const handleDeleteModal = () => {
    modalEdit.show();
  };

  const handleCloseDelete = () => {
    modalEdit.hide();
    window.location.reload(false);
  };


  useEffect(() => {
    setIsChecked(tag.includes("Recommended"));
  }, []); // Empty dependency array ensures the effect runs only once when the component mounts

  const handleCheckboxChange = (event) => {
    const { checked } = event.target;
  
    // Check if "Recommended" is already included in the tag
    const isRecommendedIncluded = tag.includes("Recommended");
  
    // Update the isChecked state based on the checkbox state
    setIsChecked(checked);
  
    // If checked and "Recommended" is not already included, add it to the tag
    // If unchecked and "Recommended" is included, remove it from the tag
    if (checked && !isRecommendedIncluded) {
      setTag(`${tag}, Recommended`);
    } else if (!checked && isRecommendedIncluded) {
      // Replace only the last occurrence of ", Recommended" to handle duplicates
      setTag(tag.replace(/, Recommended(?!.*,\s*Recommended)/, ""));
    }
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
        <div className="relative p-2 w-full max-w-5xl max-h-full">
          {/* Modal content */}
          <div className="relative bg-white rounded-lg shadow dark:bg-gray-700">
            {/* Modal header */}
            <div className="flex  p-5 border-b rounded-t dark:border-gray-600">
              <h4 className="absolute text-xl align-center font-semibold text-gray-900 lg:text-2xl dark:text-white">
                Edit Product{" "}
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
            <div className="py-2 px-4 mx-auto max-w-[60rem] lg:py-4 rounded-lg">
              <form action="#" onSubmit={handleEditProduct}>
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
                  <div className="w-full">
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
                      
                      
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="weight"
                      className="block mb-0.5 text-sm font-medium text-gray-900 dark:text-white"
                    >
                      Weight 
                    </label>
                    <input
                      type="text"
                      step="0.1"
                      name="weight"
                      id="weight"
                      value={weight ? weight : ""}
                      onChange={(e) => {
                        setWeight(e.target.value);
                      }}
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                      placeholder=" example :  5.0"
                      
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
                      
                    />
                    <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={handleCheckboxChange}
                      />
                      Recommended
   
                  </div>
                  <div>
                    <label
                      htmlFor="condition"
                      className="block mb-0.5 text-sm font-medium text-gray-900 dark:text-white"
                    >
                      Size{" "}
                    </label>
                    <input
                      type="text"
                      name="Size"
                      value={condition ? condition : ""}
                      id="condition"
                      onChange={(e) => {
                        setCondition(e.target.value);
                      }}
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                      placeholder={"Size"}
                      
                    />
                  </div>{" "}
                  <div>
                    <label
                      htmlFor="item-weight"
                      className="block mb-0.5 text-sm font-medium text-gray-900 dark:text-white"
                    >
                      Shipping Coverage 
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
                      placeholder={"Shipping Coverage"}
                       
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
                      Edit Cover
                    </label>
                    <input
                      className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400"
                      id="cover"
                      name="cover"
                      onChange={(e) => handleCover(e, setCover)}
                      type="file"
                    />
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-48 p-2 text-sm text-white bg-gray-900 rounded-lg shadow-lg opacity-0 transition-opacity duration-300 tooltip">
          Max size: 2 MB<br />
          Recommended Resolution: 300x300px <br />
                  </div>
                  <div>
                    <label
                      className="block mb-0.5 text-sm font-medium text-gray-900 dark:text-white"
                      htmlFor="multiple_files"
                    >
                      Edit Images (Your Current Images Will Be Replaced)
                    </label>
                    <input
                      className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400"
                      id="images"
                      name="images"
                      type="file"
                      multiple
                      onChange={(e) => handleImages(e, setImages)}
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
                        setDescriptionription(e.target.value);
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
                    Edit product
                  </button>
                  <button
                    type="button"
                    onClick={handleCloseDelete}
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
