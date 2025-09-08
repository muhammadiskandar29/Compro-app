import ContactWhite from "../../components/ContactWhite";
import Layout from "../../components/Layouts";
import Whatsapp from "../../components/Whatsapp";
import "public/i18n.js";
import { useTranslation } from "react-i18next";
import '../../tailwind.config'

export default function Servis() {
  const { t } = useTranslation();
  return (
    <Layout>
      <Whatsapp />
      <div className="">
        <div className="">
          <div className="">
            <figure className="w-full flex flex-col relative ">
              <img
                src="./assets/img/servis/header.jpg"
                className=" md:-mt-5"
              />

{/*Extra Large Screen Size Caption Gambar*/}
<span className="absolute top-2 ml-2 rounded-3xl mt-6 px-4 bg-white/20 hidden md:hidden lg:hidden xl:block" style={{ width: '56%' }}>
  <div className="text-black uppercase text-4xl mt-4 font-extrabold ">
    {t("servis1")}
  </div>
  <p className="md:p-2"></p>
  <div className="text-black font-semibold text-l mt-2 xl:flex"  >
  <span> {t("servis2")} </span>
  {/*<p> {t("servis49")} </p>
    <p> {t("servis3")} </p>
    <p> {t("servis4")} </p>*/}
  </div>
                 
     
  <button className="text-xs mb-4 bg-transparent hover:bg-black text-black font-semibold hover:text-white py-1 px-2 border border-black hover:border-transparent rounded-full hidden md:block mt-2 ">
    <a href="https://api.whatsapp.com/send/?phone=6281292316996&text&type=phone_number&app_absent=0">
      {t("servis5")}
    </a>
  </button>
</span>

{/* Large Screen Size Caption Gambar*/}
<span className="absolute top-2 ml-2 rounded-3xl mt-6 px-4 bg-white/20 hidden md:hidden lg:block xl:hidden" style={{ width: '56%' }}>
  <div className="text-black uppercase text-4xl mt-4 font-extrabold ">
    {t("servis1")}
  </div>
    <div className="text-black font-semibold text-xs mt-2 xl:flex"  >
  <span> {t("servis2")} </span>
  {/*<p> {t("servis49")} </p>
    <p> {t("servis3")} </p>
    <p> {t("servis4")} </p>*/}
  </div>
                 
     
  <button className="text-xs mb-4 bg-transparent hover:bg-black text-black font-semibold hover:text-white py-1 px-2 border border-black hover:border-transparent rounded-full hidden md:block mt-2 ">
    <a href="https://api.whatsapp.com/send/?phone=6281292316996&text&type=phone_number&app_absent=0">
      {t("servis5")}
    </a>
  </button>
</span>
{/* Medium Screen Size Caption Gambar*/}
<span className="absolute bottom-2 left-0 right-0 w-full px-4 bg-white/20 hidden md:block lg:hidden xl:hidden">
  <div className="text-black uppercase text-l mt-1 font-extrabold text-shadow-white">
    {t("servis1")}
  </div>
  <p className="md:p-0"></p>
  <div className="text-black font-semibold text-xs text-shadow-white md:block">
  <span className="mr-1"> {t("servis2")} </span>

  </div>
  
</span>
{/* Small Screen Size Caption Gambar*/}
<span className="absolute bottom-4 left-0 right-0 w-full px-4 bg-white/20 sm:block md:hidden lg:hidden xl:hidden">
  <div className="text-black uppercase text-xs font-extrabold text-shadow-white ">
    {t("servis1")}
  </div>
  <p className="md:p-2"></p>
  <div className="text-black font-semibold text-xxxs text-shadow-white">
  <span className="mr-1">{t("servis2")} </span>
  
  </div>
</span>
            </figure>
            
          </div>
        </div>
      {/* <section className="h-screen ">asdasds</section> */}
      <section className="relative" style={{ backgroundColor: '#3094dc' }}>
      <img src="assets/svg/BAWAH.svg" class="absolute w-full -mt-2 md:hidden"/>
      <img src="assets/svg/BAWAH.svg" class="absolute w-full -mt-4.5 hidden md:block"/>

        <video
          className="w-full -mt-1 md:pt-7"
          autoPlay
          loop
          muted={true}
         
        >
          <source src="https://res.cloudinary.com/dhyxubghz/video/upload/v1731421591/hugearns/j603wvvrowhhu8wlooax.mp4" type="video/mp4" />
        </video>
      </section>
        <div
          className="flex flex-col gap-16 mt-10"
          id="accordin-collapse"
          data-accordion="collapse"
        >
          <div>
            {/* Branding and Advertising */}
            <div className="relative w-11/12">
              <div className="absolute box-border h-8 bg-black w-11/12 rounded-tr-full rounded-br-full lg:w-[60%] -top-4">
                <div className="w-full h-full flex items-center">
                  <text className="text-white text-xs font-medium uppercase ml-8 md:text-xl">
                    {t("servis6")}{" "}
                  </text>
                </div>
              </div>
              <div className=" bg-yellow-300 border rounded-tr-3xl rounded-bl-3xl shadow dark:-800 dark:border-gray-700 md:w-90/100">
                <div className="p-4 md:flex">
                  <div className="basis-1/2 pr-0">
                    <text className="p-4 mb-2 text-sm font-bold text-black dark:text-gray-400 hidden md:block" >
                      {t("servis7")}
                    </text>
                  </div>
{/*ini ditambah untuk view metode responsif*/}
                  <div className="basis-1/2 mt-2">
                  <p className="p-2 mb-2 text-xs font-bold text-black dark:text-gray-400 sm: block md:hidden lg:hidden" >
                      {t("servis7")}
                    </p>
                    <div id="accordion-collapse-heading-1">
                      <div className=" bg-navy rounded-3xl mb-2">
                        <div className="p-2 text-left relative">
                          <button
                            className="bg-transparent"
                            data-accordion-target="#accordion-collapse-body-1"
                            aria-controls="accordion-collapse-body-1"
                          >
                            <img
                              src="./assets/plus.png"
                              className="absolute top-3 right-2"
                            />
                            <span className="text-xs uppercase font-semibold text-white dark:text-gray-400 block">
                              {t("servis8")}
                            </span>
                          </button>
                          <div
                            className="hidden"
                            id="accordion-collapse-body-1"
                            aria-labelledby="accordion-collapse-heading-1"
                          >
                            <div className="flex text-left">
                              <div className="bg-white/50 rounded-xl">
                                <text className="p-4 text-xs font-semibold text-white dark:text-gray-400 block">
                                  {t("servis9")}
                                </text>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className=" bg-navy rounded-3xl mb-2">
                      <div className="p-2 text-left relative">
                        <button
                          className="bg-transparent"
                          data-accordion-target="#accordion-collapse-body-2"
                          aria-expanded="false"
                          aria-controls="accordion-collapse-body-2"
                        >
                          <img
                            src="./assets/plus.png"
                            className="absolute top-2 right-2 md:top-2"
                          />
                          <span className="text-xs font-semibold uppercase text-white dark:text-gray-400 block">
                            {t("servis10")}
                          </span>
                        </button>
                        <div
                          className="  rounded-3xl hidden"
                          id="accordion-collapse-body-2"
                          aria-labelledby="accordion-collapse-heading-2"
                        >
                          <div className="flex text-left">
                            <div className="bg-white/50 rounded-xl">
                              <text className="p-4 text-xs font-semibold text-white dark:text-gray-400 block">
                                {t("servis11")}
                              </text>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className=" bg-navy rounded-3xl mb-2">
                      <div className="p-2 text-left relative">
                        <button
                          className="bg-transparent"
                          data-accordion-target="#accordion-collapse-body-3"
                          aria-expanded="false"
                          aria-controls="accordion-collapse-body-3"
                        >
                          <img
                            src="./assets/plus.png"
                            className="absolute top-2 right-2 md:top-2"
                          />
                          <span className="text-xs font-semibold uppercase text-white dark:text-gray-400 block">
                            {t("servis12")}
                          </span>
                        </button>
                        <div
                          className="  rounded-3xl hidden"
                          id="accordion-collapse-body-3"
                          aria-labelledby="accordion-collapse-heading-3"
                        >
                          <div className="flex text-left">
                            <div className="bg-white/50 rounded-xl">
                              <text className="p-4 text-xs font-semibold text-white dark:text-gray-400 block">
                                {t("servis13")}
                              </text>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className=" bg-navy rounded-3xl mb-2">
                      <div className="p-2 text-left relative">
                        <button
                          className="bg-transparent"
                          data-accordion-target="#accordion-collapse-body-4"
                          aria-expanded="false"
                          aria-controls="accordion-collapse-body-4"
                        >
                          <img
                            src="./assets/plus.png"
                            className="absolute top-2 right-2 md:top-4"
                          />
                          <text className="uppercase text-xs font-semibold text-white dark:text-gray-400 block">
                            {t("servis14")}
                          </text>
                        </button>
                        <div
                          className="  rounded-3xl hidden"
                          id="accordion-collapse-body-4"
                          aria-labelledby="accordion-collapse-heading-4"
                        >
                          <div className="flex text-left">
                            <div className="bg-white/50 rounded-xl">
                              <text className="p-4 text-xs font-semibold text-white dark:text-gray-400 block">
                                {t("servis15")}
                              </text>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div></div>
              </div>
            </div>
          </div>
{/* Campaign and Promotion */}
          <div className="self-end w-11/12 flex flex-col items-end relative">
            <div className="absolute box-border h-8 bg-black w-11/12 rounded-tl-full rounded-bl-full lg:w-[60%] -top-4">
              <div className="w-full h-full flex items-center">
                <text className="text-white text-xs font-medium uppercase ml-8 md:text-xl">
                  {t("servis16")}{" "}
                </text>
              </div>
            </div>
            <div className=" bg-yellow-300 border rounded-tl-3xl rounded-br-3xl shadow dark:-800 dark:border-gray-700 w-full">
                    <div className="basis-1/2 mt-4 ml-4 mr-4">
                    <text className="p-2 text-xs font-bold text-black dark:text-gray-400 sm: block md:hidden lg:hidden" >
                              {t("servis25")}
                    </text>
                    </div>
              <div className="p-4 md:flex">
                <div className="basis-1/2 mt-0">
                  <div id="accordion-collapse-heading-2">
                    <div className=" bg-navy rounded-3xl mb-2">
                      <div className="p-2 text-left relative">
                        <button
                          className="bg-transparent"
                          data-accordion-target="#accordion-collapse-body-5"
                          aria-expanded="false"
                          aria-controls="accordion-collapse-body-5"
                        >
                          <img
                            src="./assets/plus.png"
                            className="absolute top-2 md:right-2"
                          />
                          <span className="text-xs font-semibold uppercase text-white dark:text-gray-400 block ml-8 md:ml-0">
                            {t("servis17")}
                          </span>
                        </button>
                        <div
                          className="  rounded-3xl hidden"
                          id="accordion-collapse-body-5"
                          aria-labelledby="accordion-collapse-heading-5"
                        >
                          <div className="flex text-left">
                            <div className="bg-white/50 rounded-xl">
                              <text className="p-4 text-xs font-semibold text-white dark:text-gray-400 block">
                                {t("servis18")}
                              </text>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className=" bg-navy rounded-3xl mb-2">
                    <div className="p-2 text-left relative md:p-4">
                      <button
                        className="bg-transparent"
                        data-accordion-target="#accordion-collapse-body-6"
                        aria-expanded="false"
                        aria-controls="accordion-collapse-body-6"
                      >
                        <img
                          src="./assets/plus.png"
                          className="absolute top-2 md:right-2"
                        />
                        <span className="uppercase text-xs font-semibold text-white dark:text-gray-400 block ml-8 md:ml-0">
                          {t("servis19")}
                        </span>
                      </button>
                      <div
                        className="  rounded-3xl hidden"
                        id="accordion-collapse-body-6"
                        aria-labelledby="accordion-collapse-heading-6"
                      >
                        <div className="flex text-left">
                          <div className="bg-white/50 rounded-xl">
                            <text className="p-4 text-xs font-semibold text-white dark:text-gray-400 block">
                              {t("servis20")}
                            </text>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className=" bg-navy rounded-3xl mb-2">
                    <div className="p-2 text-left relative md:p-4">
                      <button
                        className="bg-transparent"
                        data-accordion-target="#accordion-collapse-body-7"
                        aria-expanded="false"
                        aria-controls="accordion-collapse-body-7"
                      >
                        <img
                          src="./assets/plus.png"
                          className="absolute top-2 md:right-2"
                        />
                        <span className="uppercase text-xs font-semibold text-white dark:text-gray-400 block ml-8 md:ml-0">
                          {t("servis21")}
                        </span>
                      </button>
                      <div
                        className="  rounded-3xl hidden"
                        id="accordion-collapse-body-7"
                        aria-labelledby="accordion-collapse-heading-7"
                      >
                        <div className="flex text-left">
                          <div className="bg-white/50 rounded-xl">
                            <text className="p-4 text-xs font-semibold text-white dark:text-gray-400 block">
                              {t("servis22")}
                            </text>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className=" bg-navy rounded-3xl mb-2">
                    <div className="p-2 text-left relative md:p-4">
                      <button
                        className="bg-transparent"
                        data-accordion-target="#accordion-collapse-body-8"
                        aria-expanded="false"
                        aria-controls="accordion-collapse-body-8"
                      >
                        <img
                          src="./assets/plus.png"
                          className="absolute top-2 md:right-2"
                        />
                        <text className="uppercase text-xs font-semibold text-white dark:text-gray-400 block ml-8 md:ml-0">
                          Media
                        </text>
                      </button>
                      <div
                        className="  rounded-3xl hidden"
                        id="accordion-collapse-body-8"
                        aria-labelledby="accordion-collapse-heading-8"
                      >
                        <div className="flex text-left">
                          <div className="bg-white/50 rounded-xl">
                            <text className="p-4 text-xs font-semibold text-white dark:text-gray-400 block">
                              {t("servis24")}
                            </text>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="w-1/2 mx-auto">
    <text className="p-2 text-sm font-bold text-black dark:text-gray-400 hidden md:block">
        {t("servis25")}
    </text>
</div>


              </div>
              <div></div>
            </div>
          </div>

{/* Sales and Distribution */}
          <div className="relative w-11/12">
            <div className="absolute box-border h-8 bg-black w-11/12 rounded-tr-full rounded-br-full lg:w-[60%] -top-4">
              <div className="w-full h-full flex items-center">
                <text className="text-white text-xs font-medium uppercase ml-8 md:text-xl">
                  {t("servis26")} {" "}
                </text>
              </div>
            </div>
            <div className=" bg-yellow-300 border rounded-tr-3xl rounded-bl-3xl shadow dark:-800 dark:border-gray-700 md:w-90/100">
              <div className="p-4 md:flex">
                <div className="basis-1/2 pr-0 mt-2">
                  <text className="p-4 mb-2 text-sm font-bold text-black dark:text-gray-400 hidden md:block" >
                    {t("servis27")}
                  </text>
                </div>
                <div className="basis-1/2 mt-2">
                <text className="p-2 mb-2 text-xs font-bold text-black dark:text-gray-400 sm: block md:hidden lg:hidden" >
                      {t("servis27")}
                    </text>
                  <div id="accordion-collapse-heading-3">
                    <div className=" bg-navy rounded-3xl mb-2">
                      <div className="p-2 text-left relative md:p-4">
                        <button
                          className="bg-transparent"
                          data-accordion-target="#accordion-collapse-body-9"
                          aria-expanded="false"
                          aria-controls="accordion-collapse-body-9"
                        >
                          <img
                            src="./assets/plus.png"
                            className="absolute top:-4 right-1 md:top-3 md:right-2"
                            

                          />
                          <text className="text-xs text-left font-semibold uppercase text-white dark:text-gray-400 mr-4 block" style={{ verticalAlign: "middle" }}>
                            {t("servis28")}
                          </text>
                        </button>
                        <div
                          className="  rounded-3xl hidden"
                          id="accordion-collapse-body-9"
                          aria-labelledby="accordion-collapse-heading-9"
                        >
                          <div className="flex text-left">
                            <div className="bg-white/50 rounded-xl">
                              <text className="p-4 text-xs font-semibold text-white dark:text-gray-400 block">
                                {t("servis29")}
                              </text>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className=" bg-navy rounded-3xl mb-2">
                      <div className="p-2 text-left relative md:p-4">
                        <button
                          className="bg-transparent"
                          data-accordion-target="#accordion-collapse-body-10"
                          aria-expanded="false"
                          aria-controls="accordion-collapse-body-10"
                        >
                          <img
                            src="./assets/plus.png"
                            className="absolute top-3 right-1 md:top-3 md:right-2"
                          />
                          <text className="uppercase text-xs font-semibold text-white dark:text-gray-400 block">
                            {t("servis30")}
                          </text>
                        </button>
                        <div
                          className="  rounded-3xl hidden"
                          id="accordion-collapse-body-10"
                          aria-labelledby="accordion-collapse-heading-10"
                        >
                          <div className="flex text-left">
                            <div className="bg-white/50 rounded-xl">
                              <span className="p-4 text-xs font-semibold text-white dark:text-gray-400 block">
                                {t("servis31")}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className=" bg-navy rounded-3xl mb-2">
                      <div className="p-2 text-left relative md:p-4">
                        <button
                          className="bg-transparent"
                          data-accordion-target="#accordion-collapse-body-11"
                          aria-expanded="false"
                          aria-controls="accordion-collapse-body-11"
                        >
                          <img
                            src="./assets/plus.png"
                            className="absolute top-4 right-1 md:top-3 md:right-2"
                          />
                          <text className="text-xs text-left font-semibold uppercase text-white dark:text-gray-400 block" style={{ verticalAlign: "middle" }}>
                            {t("servis32")}
                          </text>
                        </button>
                        <div
                          className="  rounded-3xl hidden"
                          id="accordion-collapse-body-11"
                          aria-labelledby="accordion-collapse-heading-11"
                        >
                          <div className="flex text-left">
                            <div className="bg-white/50 rounded-xl">
                              <text className="p-4 text-xs font-semibold text-white dark:text-gray-400 block">
                                {t("servis33")}
                              </text>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className=" bg-navy rounded-3xl mb-2">
                      <div className="p-2 text-left relative md:p-4">
                        <button
                          className="bg-transparent"
                          data-accordion-target="#accordion-collapse-body-12"
                          aria-expanded="false"
                          aria-controls="accordion-collapse-body-12"
                        >
                          <img
                            src="./assets/plus.png"
                            className="absolute top-3 right-1 md:top-3 md:right-2"
                          />
                          <span className="text-xs text-left font-semibold uppercase text-white dark:text-gray-400 block" style={{ verticalAlign: "middle" }}>
                            {t("servis34")}
                          </span>
                        </button>
                        <div
                          className="  rounded-3xl hidden"
                          id="accordion-collapse-body-12"
                          aria-labelledby="accordion-collapse-heading-12"
                        >
                          <div className="flex text-left">
                            <div className="bg-white/50 rounded-xl">
                              <text className="p-4 text-xs font-semibold text-white dark:text-gray-400 block">
                                {t("servis35")}
                              </text>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className=" bg-navy rounded-3xl mb-2">
                      <div className="p-2 text-left relative md:p-4">
                        <button
                          className="bg-transparent"
                          data-accordion-target="#accordion-collapse-body-18"
                          aria-expanded="false"
                          aria-controls="accordion-collapse-body-18"
                        >
                          <img
                            src="./assets/plus.png"
                            className="absolute top-3 right-1 md:top-3 md:right-2"
                          />
                          <span className="text-xs text-left font-semibold uppercase text-white dark:text-gray-400 block" style={{ verticalAlign: "middle" }}>
                            {t("servis36")}
                          </span>
                        </button>
                        <div
                          className="  rounded-3xl hidden"
                          id="accordion-collapse-body-18"
                          aria-labelledby="accordion-collapse-heading-18"
                        >
                          <div className="flex text-left">
                            <div className="bg-white/50 rounded-xl">
                              <text className="p-4 text-xs font-semibold text-white dark:text-gray-400 block">
                                {t("servis37")}
                              </text>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className=" bg-navy rounded-3xl mb-2">
                      <div className="p-2 text-left relative md:p-4">
                        <button
                          className="bg-transparent"
                          data-accordion-target="#accordion-collapse-body-13"
                          aria-expanded="false"
                          aria-controls="accordion-collapse-body-13"
                        >
                          <img
                            src="./assets/plus.png"
                            className="absolute top-3 right-1 md:top-3 md:right-2"
                          />
                          <span className="text-xs text-left font-semibold uppercase text-white dark:text-gray-400 block" style={{ verticalAlign: "middle" }}>
                            {t("servis38")}
                          </span>
                        </button>
                        <div
                          className="  rounded-3xl hidden"
                          id="accordion-collapse-body-13"
                          aria-labelledby="accordion-collapse-heading-13"
                        >
                          <div className="flex text-left">
                            <div className="bg-white/50 rounded-xl">
                              <text className="p-4 text-xs font-semibold text-white dark:text-gray-400 block">
                                {t("servis39")}
                              </text>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div></div>
            </div>
          </div>
{/* Content Production */}
          <div className="self-end w-11/12 flex flex-col items-end relative mb-8">
            <div className="absolute box-border h-8 bg-black w-11/12 rounded-tl-full rounded-bl-full lg:w-[60%] -top-4">
              <div className="w-full h-full flex items-center">
                <text className="text-white text-xs font-medium uppercase ml-8 md:text-xl" >
                  {t("servis40")}{" "}
                </text>
              </div>
            </div>
            <div className=" bg-yellow-300 border rounded-tl-3xl rounded-br-3xl shadow dark:-800 dark:border-gray-700 w-full">
              <div className="p-4 md:flex">
                <div className="basis-1/2 mt-2">
                <text className="p-2 mb-2 text-xs font-bold text-black dark:text-gray-400 sm: block md:hidden lg:hidden" >
                      {t("servis48")}
                    </text>
                  <div id="accordion-collapse-heading-4">
                    <div className=" bg-navy rounded-3xl mb-2">
                      <div className="p-2 text-left relative">
                        <button
                          className="bg-transparent"
                          data-accordion-target="#accordion-collapse-body-14"
                          aria-expanded="false"
                          aria-controls="accordion-collapse-body-14"
                        >
                          <img
                            src="./assets/plus.png"
                            className="absolute top-2 md:right-2"
                          />
                          <text className="uppercase text-xs font-semibold text-white dark:text-gray-400 block ml-8 md:ml-0">
                            {t("servis41")}
                          </text>
                        </button>
                        <div
                          className="  rounded-3xl hidden"
                          id="accordion-collapse-body-14"
                          aria-labelledby="accordion-collapse-heading-14"
                        >
                          <div className="flex text-left">
                            <div className="bg-white/50 rounded-xl">
                              <span className="p-4 text-xs font-semibold text-white dark:text-gray-400 block">
                                {t("servis42")}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className=" bg-navy rounded-3xl mb-2">
                      <div className="p-2 text-left relative">
                        <button
                          className="bg-transparent"
                          data-accordion-target="#accordion-collapse-body-15"
                          aria-expanded="false"
                          aria-controls="accordion-collapse-body-15"
                        >
                          <img
                            src="./assets/plus.png"
                            className="absolute top-2 md:right-2"
                          />
                          <span className="uppercase text-xs font-semibold text-white dark:text-gray-400 block ml-8 md:ml-0">
                            {t("servis43")}
                          </span>
                        </button>
                        <div
                          className="  rounded-3xl hidden"
                          id="accordion-collapse-body-15"
                          aria-labelledby="accordion-collapse-heading-15"
                        >
                          <div className="flex text-left">
                            <div className="bg-white/50 rounded-xl">
                              <text className="p-4 text-xs font-semibold text-white dark:text-gray-400 block">
                                {t("servis44")}
                              </text>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className=" bg-navy rounded-3xl mb-2">
                      <div className="p-2 text-left relative">
                        <button
                          className="bg-transparent"
                          data-accordion-target="#accordion-collapse-body-16"
                          aria-expanded="false"
                          aria-controls="accordion-collapse-body-16"
                        >
                          <img
                            src="./assets/plus.png"
                            className="absolute top-2 md:right-2"
                          />
                          <text className="uppercase text-xs font-semibold text-white dark:text-gray-400 block ml-8 md:ml-0">
                            Photo & video
                          </text>
                        </button>
                        <div
                          className="  rounded-3xl hidden"
                          id="accordion-collapse-body-16"
                          aria-labelledby="accordion-collapse-heading-16"
                        >
                          <div className="flex text-left">
                            <div className="bg-white/50 rounded-xl">
                              <text className="p-4 text-xs font-semibold text-white dark:text-gray-400 block ">
                                {t("servis45")}
                              </text>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className=" bg-navy rounded-3xl mb-2">
                      <div className="p-2 text-left relative">
                        <button
                          className="bg-transparent"
                          data-accordion-target="#accordion-collapse-body-17"
                          aria-expanded="false"
                          aria-controls="accordion-collapse-body-17"
                        >
                          <img
                            src="./assets/plus.png"
                            className="absolute md:right-2 vertical-align: middle"
                          />
                          <text className="uppercase text-xs font-semibold text-white dark:text-gray-400 block ml-8 md:ml-0 vertical-align: middle">
                            {t("servis46")}
                          </text>
                        </button>
                        <div
                          className="  rounded-3xl hidden"
                          id="accordion-collapse-body-17"
                          aria-labelledby="accordion-collapse-heading-17"
                        >
                          <div className="flex text-left">
                            <div className="bg-white/50 rounded-xl">
                              <text className="p-4 text-xs font-semibold text-white dark:text-gray-400 block">
                                {t("servis47")}
                              </text>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="basis-1/2 pl-0">
                  <text className="p-4 mb-2 text-sm font-bold text-black dark:text-gray-400 hidden md:block" >
                    {t("servis48")}
                  </text>
                </div>
              </div>
              <div></div>
            </div>
          </div>
        </div>
      </div>
      <ContactWhite />
    </Layout>
  );
}
