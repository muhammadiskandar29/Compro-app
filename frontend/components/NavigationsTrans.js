import React, { useState, useEffect } from "react";
import { Navbar } from "flowbite-react";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import LanguageSelector from "./language-selector";
import "public/i18n.js";

export default function NavigationsTrans() {
  const [activeLink, setActiveLink] = useState("");

  const handleLinkClick = (link) => {
    setActiveLink(link);
  };

  const [isAtTop, setIsAtTop] = useState(true);

  const [isMobile, setIsMobile] = useState(false);

  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const { i18n } = useTranslation();

  const toggleLanguageDropdown = () => {
    setShowLanguageDropdown(!showLanguageDropdown);
  };

  useEffect(() => {
    // Fungsi untuk mengevaluasi apakah layar terbaca sebagai mobile
    const checkIfMobile = () => {
      const isMobileViewport = window.innerWidth <= 768; // Ganti 768 dengan nilai yang sesuai
      setIsMobile(isMobileViewport);
    };

    // Panggil fungsi saat halaman dimuat
    checkIfMobile();

    // Tambahkan event listener untuk menanggapi perubahan ukuran layar
    window.addEventListener("resize", checkIfMobile);

    // Membersihkan event listener saat komponen tidak lagi terlihat
    return () => {
      window.removeEventListener("resize", checkIfMobile);
    };
  }, []);

  const router = useRouter();

  useEffect(() => {
    // Event listener untuk mendeteksi perubahan scroll
    const handleScroll = () => {
      if (window.scrollY === 0) {
        setIsAtTop(true); // Anda berada di atas
      } else {
        setIsAtTop(false); // Anda tidak berada di atas
      }
    };

    // Menambahkan event listener saat komponen dimount
    window.addEventListener("scroll", handleScroll);

    // Membersihkan event listener saat komponen di-unmount
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const isLinkActive = (href) => router.pathname === href;
  return (
    <>
      <Navbar
        fluid={true}
        className={
          isAtTop
            ? `w-screen top-0 sticky ${
                isMobile ? "bg-navy" : "bg-transparent"
              } z-20`
            : "w-screen top-0 sticky bg-navy z-20"
        }
      >
        <Navbar.Brand href="/">
          <figure>
            <img
              src="/assets/LogoTrans.svg"
              className="mr-3 h-7 "
              alt="Hugearns Logo"
            />
          </figure>
        </Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse className="flex">
          <Navbar.Link
            href="/about-us"
            onClick={() => setActiveLink("/about-us")}
            className={
              isLinkActive("/about-us")
                ? "sm:relative md:absolute sm:ml-0 md:-ml-16 sm:-m-0 md:-mt-3.5 sm:pt-0 md:pt-3.5 sm:px-0 md:px-2 bg-yellow-300 h-full font-extrabold"
                : "md:-mt-3"
            }
          >
            <p className="text-white mx-1 text-center mt-3 hover:text-yellow-300">
              ABOUT US
            </p>
          </Navbar.Link>
          <Navbar.Link
            href="/servis"
            onClick={() => setActiveLink("/servis")}
            className={
              isLinkActive("/servis")
                ? "sm:relative md:absolute sm:ml-0 md:-ml-8 sm:-m-0 md:-mt-3.5 sm:pt-0 md:pt-3 sm:px-0 md:px-2 bg-yellow-300 h-full font-extrabold"
                : "md:-mt-3"
            }
          >
            <button>
              <p className="text-white mx-0.5 text-center mt-3 hover:text-yellow-300">
                SERVICES
              </p>
            </button>
          </Navbar.Link>
          <Navbar.Link
            href="/work"
            onClick={() => setActiveLink("/work")}
            className={
              isLinkActive("/work")
                ? "sm:relative md:absolute sm:ml-0 md:-ml-8 sm:-m-0 md:-mt-3.5 sm:pt-0 md:pt-3.5 sm:px-0 md:px-2 bg-yellow-300 h-full font-extrabold"
                : "-mt-3 ml-1"
            }
          >
            <p className="text-white mx-1 text-center mt-3 hover:text-yellow-300">
              WORK
            </p>
          </Navbar.Link>
          <Navbar.Link
            href="/store"
            onClick={() => setActiveLink("/store")}
            className={
              isLinkActive("/store")
                ? "sm:relative md:absolute sm:ml-0 md:-ml-6 sm:-m-0 md:-mt-3.5 sm:pt-0 md:pt-3.5 sm:px-0 md:px-2 bg-yellow-300 h-full font-extrabold"
                : "-m-3 "
            }
          >
            <p className="text-white mx-1 text-center mt-3 hover:text-yellow-300">
              SHOP
            </p>
          </Navbar.Link>
          <Navbar.Link
            href="/contact-us"
            onClick={() => setActiveLink("/contact-us")}
            className={
              isLinkActive("/contact-us")
                ? "sm:relative md:absolute sm:ml-0 md:-ml-16 sm:-m-0 md:-mt-3.5 sm:pt-0 md:pt-3.5 sm:px-0 md:px-2 bg-yellow-300 h-full"
                : ""
            }
          >
            <p className="text-white hover:text-yellow-300">CONTACT</p>
          </Navbar.Link>

          <Navbar.Link className="flex">
            <button className="flex" onClick={toggleLanguageDropdown}>
              <svg
                width="32"
                height="32"
                className=""
                viewBox="0 0 37 37"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18.5013 30.8334C25.3128 30.8334 30.8346 25.3116 30.8346 18.5001C30.8346 11.6886 25.3128 6.16675 18.5013 6.16675C11.6898 6.16675 6.16797 11.6886 6.16797 18.5001C6.16797 25.3116 11.6898 30.8334 18.5013 30.8334Z"
                  stroke="white"
                  strokeWidth="2"
                />
                <path
                  d="M28.6343 11.1099C27.5186 12.4159 26.0364 13.4875 24.3102 14.2361C22.584 14.9848 20.6634 15.389 18.7069 15.4153C16.7505 15.4417 14.8144 15.0895 13.0587 14.3877C11.3029 13.686 9.77779 12.6549 8.60938 11.3797"
                  stroke="white"
                  strokeWidth="2"
                />
                <path
                  d="M28.6343 25.8903C27.5186 24.5843 26.0364 23.5127 24.3102 22.7641C22.584 22.0155 20.6634 21.6112 18.7069 21.5849C16.7505 21.5585 14.8144 21.9108 13.0587 22.6124C11.3029 23.3142 9.77779 24.3452 8.60938 25.6205"
                  stroke="white"
                  strokeWidth="2"
                />
                <path
                  d="M18.5 6.16675V30.8334"
                  stroke="white"
                  strokeWidth="2"
                />
              </svg>
              <p className=" text-white hover:text-yellow-300">EN</p>
            </button>
            {showLanguageDropdown && (
              <div className="flex">
                <LanguageSelector />
              </div>
            )}
          </Navbar.Link>
        </Navbar.Collapse>
      </Navbar>
    </>
  );
}
