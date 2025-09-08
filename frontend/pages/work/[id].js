import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useRouter } from "next/router";
import { Navigation, Pagination } from "swiper/modules";
import Navigations from "../../components/Navigations";
import { Swiper, SwiperSlide } from "swiper/react";
import ContactWhite from "../../components/ContactWhite";
import Whatsapp from "../../components/Whatsapp";
import { useState, useEffect } from "react";
import axios from "axios";
import "public/i18n.js";
import { useTranslation } from "react-i18next";
import he from "he";

function encodeHTML(html) {
  return he.encode(html);
}

export default function DetailWork(params) {
  const { t } = useTranslation();
  const router = useRouter();
  const { id } = router.query;
  const selectedId = id;

  // const baseURL = `https://api.hugearns.com/v1/project/`;
  const baseURL = `https://api.hugearns.com/v1/project/${selectedId}?limit=30`;
  const [post, setPost] = useState(null);
  useEffect(() => {
    axios.get(baseURL).then((response) => {
      setPost(response.data);
    });
  }, [id]);

  if (!post) return null;

  return (
    <div>
      <Navigations />
      <Whatsapp />
      <div>
        <img
          className="object-cover w-full md:-mt-0 h-52 md:h-96"
          src={"https://api.hugearns.com/v1/file/" + post.data.cover}
        />
        <div>
        a
          <div className="flex">
            <div className="relative box-border h-auto bg-yellow-300 rounded-tr-full rounded-br-full z-0 w-auto bottom-8 ">
              <div className="w-full h-full flex items-center pr-4 py-2">
                <p className="text-black text-xs ml-8 mr-2 md:text-xl font-extrabold px-1">
                  {post.data.title}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className=" md: relative bg-white flex flex-col  ">
        <div className=" hidden md:flex flex-row gap-16 mt-4 text-xs px-12 shadow-md pb-4">
          <div>
            <p className="text-black text-xs text-center font-bold">
              {t("work5")}
            </p>
            <p className="text-black text-xs font-normal text-center">
              {post.data.date}
            </p>
          </div>
          <div>
            <p className="text-black text-xs text-center font-bold">Client</p>
            <p className="text-black text-xs font-normal text-center">
              {post.data.client}
            </p>
          </div>
          <div>
            <p className="text-black text-xs text-center font-bold">
              {t("work7")}
            </p>
            <p className="text-black text-xs font-normal text-center">
              {post.data.location}
            </p>
          </div>
          <div>
            <p className="text-black text-xs text-center font-bold">
              {t("work8")}
            </p>
            <p className="text-black text-xs font-normal text-center">
              {post.data.category}
            </p>
          </div>
        </div>

        <div className=" hidden md:block p-3">
          
        </div>

        <div className="flex flex-col  mb-8 text-left  md:flex-row mt-0 px-8 gap-4">
          <div className="flex flex-col md basis-1/2">
            <div>
              <p className="text-black text-xl font-bold">{t("work9")}</p>
            </div>
            <div>
              <p className="text-black  text-xs pt-4">
                {post.data.brief}
              </p>
            </div>
          </div>
          <div className="flex flex-col basis-1/2">
            <div>
              <p className="text-black text-xl font-bold">{t("work10")}</p>
            </div>
            <div>
            {post.data.mission ? (
      <p
        className="text-black text-xs pt-4"
        dangerouslySetInnerHTML={{ __html: encodeHTML(post.data.mission).replace(/\n/g, "<br>") }}
      />
    ) : null}
            </div>
          </div>
        </div>

        <div>
          <div className="py-8 px-8 md:px-20">
            <Swiper
              modules={[Navigation, Pagination]}
              className=""
              spaceBetween={20}
              centeredSlides={true}
              pagination={true}
              navigation={true}
              loop={true} // Set loop to true for infinite looping
              slidesPerView={3}
              autoHeight
              breakpoints={{
                200: {
                  slidesPerView: 1,
                },
                1000: {
                  slidesPerView: 3,
                },
              }}
            >
              {post.data.images.map((item, index) => (
                <SwiperSlide>
                  {({ isActive }) => (
                    <div
                      className={`group relative transform transition-transform ${
                        isActive ? "scale-100" : "scale-75"
                      }`}
                    >
                      <img
                        src={"https://api.hugearns.com/v1/file/" + item}
                        alt={item.name}
                        className="object-cover rounded-lg w-full h-52"
                      />
                    </div>
                  )}
                </SwiperSlide>
              ))}
             
            </Swiper>
          </div>
        </div>

        <div className="place-self-center mb-8">
          <a
            href="/work"
            className="inline-flex items-center px-2 rounded-full py-1 text-xs font-thin text-center text-white bg-navy hover:bg-white focus:ring-4 "
          >
            {t("work11")}{" "}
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
        <ContactWhite />
      </div>
    </div>
  );
}
