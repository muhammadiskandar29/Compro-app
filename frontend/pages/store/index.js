import React from "react";
import Whatsapp from "../../components/Whatsapp";
import { useState, useEffect } from "react";
import axios from "axios";
import "public/i18n.js";
import { useTranslation } from "react-i18next";
import ResponsivePagination from 'react-responsive-pagination';
import { Pagination } from "flowbite-react";

const Cards = React.lazy(() => import("../../components/Cards"));
const Layout = React.lazy(() => import("../../components/Layouts"));

export default function Store(params) {
  const { t } = useTranslation();
  const [post, setPost] = useState(null);
  const [item, setItem] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [category, setCategory] = useState("");
  
  const urlItem =
    category !== ""
      ? `https://api.hugearns.com/v1/product?limit=6&page=${pageNumber}&category=${category}`
      : `https://api.hugearns.com/v1/product?limit=6&page=${pageNumber}`;
    const urlRecommend = `https://api.hugearns.com/v1/product`;
    const fetchAllRecommendedItems = async () => {
      try {
        const allRecommendedItems = [];
        let currentPage = 1;
        let totalPages = 1; // Initialize to 1 to ensure at least one iteration
    
        // Fetch recommended items from each page until there are no more pages
        while (currentPage <= totalPages) {
          const response = await axios.get(`${urlRecommend}?limit=6&page=${currentPage}`);
          const recommendedItems = response.data.data.filter(item => 
            item.tag.toLowerCase().includes("recommended") && // Check if "recommended" is present in the tag
            /\brecommended\b/i.test(item.tag) // Check if "recommended" is a whole word, case-insensitive
          );
          allRecommendedItems.push(...recommendedItems);
          totalPages = response.data.meta.total_page;
          currentPage++;
        }
    
        // Update state with all recommended items
        setPost(allRecommendedItems);
      } catch (error) {
        console.error("Error fetching recommended items:", error);
      }
    };

  useEffect(() => {
    axios.get(urlItem).then((response) => {
      setItem(response.data);
    });
    fetchAllRecommendedItems();
  }, [pageNumber, category]);

  const totalPages = item && item.meta ? item.meta.total_page : 0; // Check if item and item.meta are not null

  
  const handlePageChange = (newPage) => {
         setPageNumber(newPage);
    
  };

  const onPageChange = (page) => {
    setPageNumber(page);
  };

  function handleClickCategory(category) {
    setCategory(category);
    setPageNumber(1);
  }

  if (!post) return null;
  if (!item) return null;
  if (!pageNumber) return null;
  return (
    <Layout>
      <Whatsapp />
      <div>
        <div className="">
          <div>
            <div>
              <figure className="w-full flex flex-col relative">
                <img
                  className="md:-mt-5"
                  src="./assets/img/store/cover/cover.png"
                />

              {/* Extra Large Screen Size */}
              <div className="absolute top-2 ml-2 rounded-3xl w-1/2 mt-6 px-4 bg-white/20 z-40  hidden md:hidden lg:hidden xl:block">
                <text className="text-black uppercase text-4xl mt-4 font-extrabold ">
                  {t("shop1")}
                </text>
                <p className="md:p-2"></p>
                <text className="text-black font-semibold text-l mt-2 lg:flex">
                <span>{t("shop2")} </span>
                </text>

                <button className="text-xs mb-4 bg-transparent hover:bg-black text-black font-semibold hover:text-white py-1 px-2 border border-black hover:border-transparent rounded-full hidden md:block mt-2 z-40">
                  <a href="https://api.whatsapp.com/send/?phone=6281292316996&text&type=phone_number&app_absent=0">
                    {t("servis5")}
                  </a>
                </button>
              </div>

                {/* Large Screen Size */}
               <div className="absolute top-2 ml-2 rounded-2xl w-1/2 mt-6 px-4 bg-white/20 z-40 hidden md:hidden lg:block xl:hidden">
                <text className="text-black uppercase text-xl md:mt-4 font-extrabold">
                  {t("shop1")}
                </text>
                <p className="md:p-2"></p>
                <text className="text-black font-semibold text-xs hidden md:block">
                <span>{t("shop2")} </span>
                </text>

                <button className="text-xs mb-4 bg-transparent hover:bg-black text-black font-semibold hover:text-white py-1 px-2 border border-black hover:border-transparent rounded-full hidden md:block mt-2 z-40">
                  <a href="https://api.whatsapp.com/send/?phone=6281292316996&text&type=phone_number&app_absent=0">
                    {t("servis5")}
                  </a>
                </button>
              </div>

{/* Medium Screen Size */}
            <div className="absolute bottom-2 left-0 right-0 w-full px-4 bg-white/20 hidden md:block lg:hidden">
                <text className="text-black uppercase text-l mt-1 font-extrabold text-shadow-white">
                  {t("shop1")}
                </text>
                <p className="md:p-0"></p>
                <text className="text-black font-semibold text-xs text-shadow-white md:block">
                  {t("shop2")}
                </text>

{/* Medium Screen Size Logo*/}
             <button className="mt-1 text-xs bg-transparent hover:bg-white bg-white hover:text-white border-2 border-white hover:border-transparent rounded-full md:mt-2 z-10">
                    <a href="https://linktr.ee/hugearns">
                      <div className="flex">
                        <img
                          src="/assets/lazada.svg"
                          className="mr-1 p-1 h-5 "
                          alt="Lazada Logo"
                        />
                        <img
                          src="/assets/shopee.svg"
                          className="mr-1 p-1 h-5"
                          alt="Shopee Logo"
                        />
                        <img
                          src="/assets/tokopedia.svg"
                          className="mr-1 p-1 h-5"
                          alt="Tokopedia Logo"
                        />
                      </div>
                    </a>
                  </button>
                
              </div>

              {/* Small Screen Size */}
              <div className="absolute bottom-2 left-0 right-0 w-full px-4 bg-white/20 sm:block md:hidden lg:hidden xl:hidden">
                <div className="text-black uppercase text-xs font-extrabold text-shadow-white">
                  {t("shop1")}
                </div>
                <div className="text-black font-semibold text-xxxs text-shadow-white md:block">
                  {t("shop2")}
                  </div>
              {/* Small Screen Size */}
              <button className="z-0 mt-1 text-xs bg-transparent hover:bg-white bg-white hover:text-white border-2 border-white hover:border-transparent rounded-full md:mt-2 z-0">
                    <a href="https://linktr.ee/hugearns">
                      <div className="flex">
                        <img
                          src="/assets/lazada.svg"
                          className="mr-1 p-1 h-4 "
                          alt="Lazada Logo"
                        />
                        <img
                          src="/assets/shopee.svg"
                          className="mr-1 p-1 h-4"
                          alt="Shopee Logo"
                        />
                        <img
                          src="/assets/tokopedia.svg"
                          className="mr-1 p-1 h-4"
                          alt="Tokopedia Logo"
                        />
                      </div>
                    </a>
                  </button>
                           </div>

              {/* Large Screen Size */}
                <span className="absolute top-12 ml-0 left-5 inset-y-0 lg:mt-2 xml:mt-10 hidden lg:block">
                  <div className="flex md:mt-48">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="#ffff"
                      height="45"
                      viewBox="0 -960 960 960"
                      width="45"
                      className="hidden xl:block"
                    >
                      <path d="M263.788-96Q234-96 213-117.212q-21-21.213-21-51Q192-198 213.212-219q21.213-21 51-21Q294-240 315-218.788q21 21.213 21 51Q336-138 314.788-117q-21.213 21-51 21Zm432 0Q666-96 645-117.212q-21-21.213-21-51Q624-198 645.212-219q21.213-21 51-21Q726-240 747-218.788q21 21.213 21 51Q768-138 746.788-117q-21.213 21-51 21ZM222-768h570q14 0 20.5 11t1.5 23L702.627-476.145Q694-456 676.5-444 659-432 637-432H317l-42 72h493v72H276q-43 0-63.5-36.153Q192-360.305 213-396l52-90-131-306H48v-72h133l41 96Z" />
                    </svg>
                    <img
                      src="/assets/LogoTrans.svg"
                      className="mr-1 h-7 hidden xl:block"
                      alt="Hugearns Logo"
                    />
                    <div className="text-xl font-semibold text-white hidden xl:block">
                      Official Store
                    </div>
                  </div>

                  <button className="z-0 text-xs bg-transparent hover:bg-white bg-white hover:text-white py-2 px-2 border-4 border-white hover:border-transparent rounded-full xl:mt-2 z-0 hidden md:hidden lg:block">
                    <a href="https://linktr.ee/hugearns">
                      <div className="flex">
                        <img
                          src="/assets/lazada.svg"
                          className="mr-4 h-4 lg:h-4 xl:h-7 "
                          alt="Lazada Logo"
                        />
                        <img
                          src="/assets/shopee.svg"
                          className="mr-4 h-4 lg:h-4 xl:h-7"
                          alt="Shopee Logo"
                        />
                        <img
                          src="/assets/tokopedia.svg"
                          className="mr-4 mt-1 h-4 lg:h-4 xl:h-7"
                          alt="Tokopedia Logo"
                        />
                      </div>
                    </a>
                  </button>
                </span>
              </figure>
            </div>

            <div className="bg-white z-10">
              <div>
                <div>
                  <div className="relative w-3/4 lg:w-[40%] mt-3">
                    <img
                      className="w-full h-auto "
                      src="./assets/svg/yellowBar.svg"
                    ></img>

                    <div className=" absolute top-0 left-0 w-full h-full flex items-center justify-center">
                      <p className="text-black text-xs md:text-lg font-semibold">
                        {t("shop7")}
                      </p>
                    </div>
                  </div>

                  {/*ini untuk reccomended*/}
                  
                  
                  <div className="grid mt-4 gap-8 place-items-center grid-cols-1 lg:grid-cols-3 lg:mx-12 xl:mx-24">
                    
                    {post.map((item) => ( // Use post.map instead of post.data


<div key={item.id} className="relative">
<div
  className="absolute top-2 left-2 z-10 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold text-black shadow-md animate-fade-in"
  style={{ backgroundColor: 'rgb(250, 202, 21)' }}
>
  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-black" viewBox="0 0 20 20" fill="currentColor">
    <path d="M9.049 2.927C9.469 2.308 10.531 2.308 10.951 2.927l6.518 9.646c.47.695-.052 1.627-.951 1.627H4.482c-.899 0-1.421-.932-.951-1.627l6.518-9.646z" />
  </svg>
  Promo 20%
</div>
<Cards {...item} />
</div>

    ))}
                    
                    {/*{post.data.map((item) => (
                      <Cards key={item.id} {...item} />
                    ))}*/}
                  </div>{" "}
                </div>
                <div className="relative w-3/4 mt-4 lg:w-[40%]">
                  <img
                    className="w-full h-auto "
                    src="./assets/svg/yellowBar.svg"
                  ></img>

                  <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
                    <p className="text-black text-xs md:text-lg font-semibold">
                      {t("shop8")}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex mb-2 flex-wrap justify-center w-full gap-x-5 gap-y-2 md:gap-y-5 px-2 py-4 ">
                <figure className="  w-1/6 md:w-10/100">
                  <button onClick={() => handleClickCategory("Leather")}>
                    <img
                      className=""
                      src="./assets/img/store/categories/1.png"
                      alt="Leather Craft"
                    />
                  </button>
                </figure>
                <figure className="  w-1/6 md:w-10/100">
                  <button onClick={() => handleClickCategory("Pottery")}>
                    <img
                      className=""
                      src="./assets/img/store/categories/2.png"
                      alt="Pottery"
                    />
                  </button>
                </figure>
                <figure className="  w-1/6 md:w-10/100">
                  <button onClick={() => handleClickCategory("Wooden")}>
                    <img
                      className=""
                      src="./assets/img/store/categories/3.png"
                      alt="Wooden"
                    />
                  </button>
                </figure>
                <figure className="  w-1/6 md:w-10/100">
                  <button onClick={() => handleClickCategory("Packages")}>
                    <img
                      className=""
                      src="./assets/img/store/categories/4.png"
                      alt="Packages"
                    />
                  </button>
                </figure>

                <figure className="  w-1/6 md:w-10/100">
                  <button onClick={() => handleClickCategory("Tailored")}>
                    <img
                      className=""
                      src="./assets/img/store/categories/5.png"
                      alt="Tailored"
                    />
                  </button>
                </figure>
                <figure className="  w-1/6 md:w-10/100">
                  <button onClick={() => handleClickCategory("Printing")}>
                    <img
                      className=""
                      src="./assets/img/store/categories/6.png"
                      alt="Printing"
                    />
                  </button>
                </figure>
                <figure className="  w-1/6 md:w-10/100">
                  <button onClick={() => handleClickCategory("Harmless")}>
                    <img
                      className=""
                      src="./assets/img/store/categories/7.png"
                      alt="Harmless"
                    />
                  </button>
                </figure>
              </div>
              <div className="relative w-3/4 lg:w-[40%]">
                <img
                  className="w-full h-auto "
                  src="./assets/svg/yellowBar.svg"
                ></img>

                <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
                  <p className="text-black text-xs md:text-lg font-semibold">
                    {t("shop15")}
                  </p>
                </div>
              </div>
              <div>
                <div className="grid mt-4 gap-8 place-items-center grid-cols-1 lg:grid-cols-3 lg:mx-12 xl:mx-24">
                  {item.data.map((item) => (
                    <Cards key={item.id} {...item} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <nav className="flex justify-center p-4 hidden md:block">
      <div className="max-w-full sm:max-w-[300px] md:max-w-full overflow-x-auto hidden md:block">
      <ResponsivePagination
          current={pageNumber}
          total={totalPages}
          onPageChange={handlePageChange}
          maxWidth="500"
          
        />
      </div>

      </nav>
      
      <div className="flex justify-center p-4 sm:block md:hidden">
      <Pagination
        layout="navigation"
        currentPage={pageNumber}
        totalPages={totalPages}
        onPageChange={onPageChange}
        showIcons
            
      />

    </div>

    </Layout>
  );
}
