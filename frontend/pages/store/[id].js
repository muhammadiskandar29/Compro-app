import React, { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/router";
import Navigations from "../../components/Navigations";
import Whatsapp from "../../components/Whatsapp";
import Cards from "../../components/Cards";
import FooterSolid from "../../components/FooterSolid";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useTranslation } from "react-i18next";
import he from "he";

export default function DetailStore() {
  const { t } = useTranslation();
  const router = useRouter();
  const { id } = router.query;
  const baseURL = `https://api.hugearns.com/v1/product/${id}`;
  const urlRecommend = `https://api.hugearns.com/v1/product`;

  const [post, setPost] = useState(null);
  const [rcmnd, setRcmnd] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);

  const fetchAllRecommendedItems = async () => {
    try {
      const allRecommendedItems = [];
      let currentPage = 1;
      let totalPages = 1; // Initialize to 1 to ensure at least one iteration

      // Fetch recommended items from each page until there are no more pages
      while (currentPage <= totalPages) {
        const response = await axios.get(
          `${urlRecommend}?limit=6&page=${currentPage}`
        );
        const recommendedItems = response.data.data.filter(
          (item) =>
            item.tag.toLowerCase().includes("recommended") && // Check if "recommended" is present in the tag
            /\brecommended\b/i.test(item.tag) // Check if "recommended" is a whole word, case-insensitive
        );
        allRecommendedItems.push(...recommendedItems);
        totalPages = response.data.meta.total_page;
        currentPage++;
      }

      // Update state with all recommended items
      setRcmnd(allRecommendedItems);
    } catch (error) {
      console.error("Error fetching recommended items:", error);
    }
  };

  function encodeHTML(html) {
    return he.encode(html);
  }
  {/*Perubahan useEffect*/ }
  useEffect(() => {
    if (id) {
      axios.get(baseURL).then((response) => {
        setPost(response.data);
      });
      fetchAllRecommendedItems();
    }
  }, [id]);

  if (!post || !rcmnd) return null;
  {/*End Perubahan useEffect*/ }

  return (
    <div>
      <Navigations />
      <Whatsapp />
      <div className="flex flex-col gap-8 mt-8">
        <div className="relative w-11/12">
          <div className="absolute box-border h-auto bg-yellow-300 w-auto rounded-tr-full rounded-br-full -top-4">
            <div className="w-full h-full flex items-center pr-4 py-2">
              <p className=" text-xs font-bold ml-8 md:text-sm uppercase">
                {post.data.category} / {post.data.title}
              </p>

            </div>
          </div>
        </div>
        <div className="relative">
          <div className="pt-8 px-8 md:px-20">
            <Swiper
              spaceBetween={20}
              centeredSlides={true}
              pagination={{
                el: ".swiper-pagination",
                clickable: true,
              }}
              navigation={{
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
              }}
              modules={[Navigation, Pagination]}
              loop={true}
              slidesPerView={3}
              autoHeight
              breakpoints={{
                200: {
                  // width: 576,
                  slidesPerView: 1,
                },
                1000: {
                  // width: 768,
                  slidesPerView: 3,
                },
              }}
            >
              {post.data.images.map((item, index) => (
                <SwiperSlide>
                  <div
                    className={`group relative transform transition-transform`}
                  >
                    <img
                      src={"https://api.hugearns.com/v1/file/" + item}
                      alt={item.title}
                      className="rounded-lg w-48 h-48"
                    />
                  </div>
                </SwiperSlide>
              ))}
              <div className="p-2">
                <div className="swiper-button-next w-10 h-10 flex justify-center items-center"></div>
              </div>
              <div className="p-2">
                <div className="swiper-button-prev w-10 h-10 flex justify-center items-center"></div>
              </div>
              <div className="swiper-pagination"></div>
            </Swiper>
          </div>
        </div>
        <div className="flex flex-col gap-2  mt-4 md:flex-row sm:px-8 px-8">
          <div className="flex flex-col basis-4/5">
            <div>
              <p className="text-black text-xl font-bold">{post.data.title}</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2 -mt-2 md:flex-row sm:px-8 px-8">
          <div className="flex flex-col basis-1/2 gap-2 md:flex-row">
            <table className="flex flex-col">
              <tbody>
                <tr>
                  <td className="text-black text-xs  mt-2 text-left align-top pb-1">{t("shop10")}</td>
                  <td className="text-black text-xs  mt-2 text-left align-top pb-1">:</td>
                  <td className="text-black text-xs  mt-2 text-left align-top pb-1">{post.data.category}</td>

                </tr>
                <tr>
                  <td className="text-black text-xs  mt-2 text-left align-top pb-1">{t("shop16")}</td>
                  <td className="text-black text-xs  mt-2 text-left align-top pb-1">:</td>
                  <td className="text-black text-xs  mt-2 text-left align-top pb-1">{post.data.condition}</td>
                </tr>
                <tr>
                  <td className="text-black text-xs  mt-2 text-left align-top pb-1 text-left align-top pb-1">{t("shop17")}</td>
                  <td className="text-black text-xs  mt-2 text-left align-top pb-1">:</td>
                  <td className="text-black text-xs  mt-2 text-left align-top pb-1" style={{ textTransform: 'capitalize' }}>{post.data.tag}</td>
                </tr>
                <tr>
                  <td className="text-black text-xs  mt-2 text-left align-top pb-1">{t("shop12")}</td>
                  <td className="text-black text-xs  mt-2 text-left align-top pb-1">:</td>
                  <td className="text-black text-xs  mt-2 text-left align-top pb-1">{post.data.weight}</td>
                </tr>

                <tr>
                  <td className="text-black text-xs  mt-2 text-left align-top pb-1">{t("shop18")}</td>
                  <td className="text-black text-xs  mt-2 text-left align-top pb-1">:</td>
                  <td className="text-black text-xs  mt-2 text-left align-top pb-1">{post.data.link}</td>
                </tr>
                <tr>
                  <td className="text-black text-xs  mt-2 text-left align-top pb-1">{t("shop19")}</td>
                  <td className="text-black text-xs  mt-2 text-left align-top pb-1">:</td>
                  <td className="text-black text-xs  mt-2 text-left align-top pb-1">{post.data.price}</td>
                </tr>

              </tbody>
            </table>
          </div>

          <div className="flex flex-col basis-1/2">
            <div className="h-full">
              <p className="text-black text-xs font-medium">
                {t("shop13")} :
              </p>
            </div>
            <div className="text-black text-xs mt-2" dangerouslySetInnerHTML={{ __html: encodeHTML(post.data.description).replace(/\n/g, "<br>") }} />
          </div>
        </div>
        <div className="px-8 md:px-12 md:self-end">
          {/*Button Perubahan*/}
          <button className="box-border bg-navy w-40 rounded-full">
            <a href={`https://api.whatsapp.com/send/?phone=6281292316996&text=Hello%20HUGeARNS,%0A%0AI%20want%20to%20ask%20about%20this%20product%20${encodeURIComponent(post.data.title)}%0A%0AYou can check it out here: ${encodeURIComponent(window.location.href)}`}>
              <div className="flex flex-row place-items-center justify-center gap-2 py-2">
                <p className="text-white text-xs">{t("servis5")}</p>
              </div>
            </a>
          </button>
          {/*Button Perubahan*/}
        </div>

        <div className="relative w-11/12 mt-8">
          <div className="absolute box-border h-auto bg-yellow-300 w-auto rounded-tr-full rounded-br-full -top-4">
            <div className="w-full h-full flex items-center pr-4 py-2">
              <p className=" text-xs font-bold ml-8 md:text-sm">
                {t("shop14")}
              </p>
            </div>
          </div>
        </div>
        <div className="grid mt-4 gap-8 place-items-center grid-cols-1 lg:grid-cols-3 lg:mx-12 xl:mx-24">
          {rcmnd.map((item) => (
            <Cards key={item.id} {...item}></Cards>
          ))}
        </div>{" "}
        <div className="place-self-center mb-8">
          <a
            href="/store"
            className="inline-flex items-center px-2 rounded-full py-1 text-xs font-thin text-center text-white bg-navy hover:bg-white focus:ring-4 "
          >
            {t("shop21")}{" "}
            <svg
              aria-hidden="true"
              className="w-3 h-3 ml-2 -mr-1"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </a>
        </div>
        <FooterSolid />
      </div>
    </div>
  );
}



