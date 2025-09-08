import React from "react";
import Layout from "../../components/Layouts";
import CardWork from "../../components/CrardWork";
import Whatsapp from "../../components/Whatsapp";
import CardWorkRow from "../../components/CardWorkRow";
import { useState, useEffect } from "react";
import ContactWhite from "../../components/ContactWhite";
import axios from "axios";
import { useMediaQuery } from "react-responsive";
import "public/i18n.js";
import { useTranslation } from "react-i18next";
import ResponsivePagination from 'react-responsive-pagination';
import { Pagination } from "flowbite-react";

export default function Store(params) {
  const { t } = useTranslation();
  const isDesktop = useMediaQuery({ query: "(min-width: 1024px)" });
  const [post, setPost] = useState(null);
  const [pageNumber, setPagenumber] = useState(1);
  const [sortOrder, setSortOrder] = useState('date_desc'); // or 'date_desc'

  const baseURL = `https://api.hugearns.com/v1/project?limit=6&page=${pageNumber}&sort=${sortOrder}`;

  useEffect(() => {
    axios.get(baseURL).then((response) => {
      setPost(response.data);
    });
  }, [pageNumber, sortOrder]);

  if (!post) return null;

  function handlePageChange(index) {
    setPagenumber(index);
  }

  return (
    <Layout>
      <Whatsapp />
      <div>
        <div className="relative top-0 z-[1]">
          <div>
            <div>
              <figure className="w-full flex flex-col relative">
                <img
                  className="md:-mt-5"
                  src="./assets/img/project/header.jpg"
                />

                {/* Extra Large Screen Size */}
                <span className="absolute top-2 ml-2 rounded-3xl mt-6 px-4 bg-white/20 hidden md:hidden lg:hidden xl:block" style={{ width: '56%' }}>
                  <div className="text-black uppercase text-4xl mt-4 font-extrabold">
                                        {t("work1")}
                  </div>
                  <div className="text-black font-semibold text-l mt-2 xl:flex"  style={{ textAlign: 'justify' }}>
                    {t("work2")}
                   
                  </div>
                  <button className="text-xs mb-4 bg-transparent hover:bg-black text-black font-semibold hover:text-white py-1 px-2 border border-black hover:border-transparent rounded-full hidden md:block mt-2">
                  <a href="https://api.whatsapp.com/send/?phone=6281292316996&text&type=phone_number&app_absent=0">
                    {t("work3")}
                    </a>
                  </button>
                </span>

{/* Large Screen Size */}
<span className="absolute top-2 ml-2 rounded-3xl mt-6 px-4 bg-white/20 hidden md:hidden lg:block xl:hidden" style={{ width: '56%' }}>
                  <div className="text-black uppercase text-2xl mt-4 font-extrabold">
                                        {t("work1")}
                  </div>
                  <div className="text-black font-semibold text-xs mt-2 lg:flex"  style={{ textAlign: 'justify' }}>
                    {t("work2")}
                    
                  </div>
                  <button className="text-xs mb-4 bg-transparent hover:bg-black text-black font-semibold hover:text-white py-1 px-2 border border-black hover:border-transparent rounded-full hidden md:block mt-2">
                  <a href="https://api.whatsapp.com/send/?phone=6281292316996&text&type=phone_number&app_absent=0">
                    {t("work3")}
                    </a>
                  </button>
                </span>

                {/* Medium Screen Size */}
                <span className="absolute bottom-2 left-0 right-0 w-full px-4 bg-white/20 hidden md:block lg:hidden">
                  <div className="text-black uppercase text-l mt-1 font-extrabold text-shadow-white">
                    {t("work1")}
                  </div>
                  <div className="text-black font-bold text-xs text-shadow-white md:block">
                    {t("work2")}{" "}
                  </div>
                </span>

                 {/* Small Screen Size */}
                 <span className="absolute bottom-2 left-0 right-0 w-full px-4 bg-white/20 sm:block md:hidden lg:hidden">
                  <div className="text-black uppercase text-xs font-extrabold text-shadow-white">
                    {t("work1")}
                  </div>
                  <div className="text-black font-semibold text-xxxs text-shadow-white">
                    {t("work2")}
                    
                  </div>
                </span>

              </figure>
            </div>
            <div>
              <div>
                <div>
                  <div className="relative w-3/4 md:w-[40%] mt-3">
                    <img
                      className="w-full h-auto "
                      src="./assets/svg/yellowBar.svg"
                    ></img>

                    <div className=" absolute top-0 left-0 w-full h-full flex items-center justify-center">
                      <p className="text-navy text-xs uppercase md:text-l lg:text-2xl font-bold">
                        {t("work4")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="grid grid-rows-1 mt-4 sm:mx-2 px-8 md:mx-20 grid-cols-2 gap-8 place-items-center">
           
                {post.data.map((item, index) => (
        <React.Fragment key={item.id}>
          {isDesktop ? (
            // Desktop/medium view
            index % 3 === 0 ? (
              <CardWork key={item.id} {...item} />
            ) : (
              <CardWorkRow key={item.id} {...item} />
            )
          ) : (
            // Mobile view
            <CardWork key={item.id} {...item} />
          )}
        </React.Fragment>
      ))}
                      </div>
                      <div className="max-w-full p-4 overflow-x-auto hidden md:block">
                      <ResponsivePagination
        current={pageNumber}
        total={post.meta.total_page}
        onPageChange={handlePageChange}
      />

</div>
      
      <div className="flex justify-center p-4 sm:block md:hidden">
      <Pagination
        layout="navigation"
        currentPage={pageNumber}
        totalPages={post.meta.total_page}
        onPageChange={handlePageChange}
        showIcons
            
      />
</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <ContactWhite />
    </Layout>
  );
}
