import "../styles/Home.module.css";
import React, { useState, useEffect } from "react";
import { Navbar } from "flowbite-react";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import LanguageSelector from "./language-selector";
import "public/i18n.js";


export default function Navigations({ data }) {
  const [isAtTop, setIsAtTop] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const { i18n } = useTranslation();
  const router = useRouter();

  useEffect(() => {
    const checkIfMobile = () => {
      const isMobileViewport = window.innerWidth <= 1000;
      setIsMobile(isMobileViewport);
    };

    checkIfMobile();

    window.addEventListener("resize", checkIfMobile);

    return () => {
      window.removeEventListener("resize", checkIfMobile);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY === 0) {
        setIsAtTop(true);
      } else {
        setIsAtTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleChangeLanguage = (language) => {
    i18n.changeLanguage(language);
  };

  const isLinkActive = (href) => router.pathname.includes(href);

    return (
    <>
      <Navbar
        fluid={true}
        className={
          data === true
            ? "w-screen top-0 bg-navy z-50"
            : "w-screen top-0 sticky bg-navy z-50"
        }
      >
        <Navbar.Brand href="/">
          <figure>
            <img
              src="/assets/LogoTrans.svg"
              className="h-8 py-1"
              alt="Hugearns Logo"
            />
          </figure>
        </Navbar.Brand>
        <Navbar.Toggle />

        
        <Navbar.Collapse className="">
          

    
        <Navbar.Link
  href="/about-us"
  active={isLinkActive("/about-us")}
  style={{
    backgroundColor: isLinkActive("/about-us") ? "#faca15" : "",
    padding: isLinkActive("/about-us") ? "0.5rem 0.5rem" : "0.5rem"
  }}
  className={`h-full ${isLinkActive("/about-us") ? "font-extrabold" : ""} md:-mr-7`}
>
  <p
    className={`text-white ${
      isLinkActive("/about-us") ? "hover:text-white" : "hover:text-[#faca15]"
    }`}
  >
    ABOUT US
  </p>

</Navbar.Link>
<Navbar.Link
  href="/servis"
  active={isLinkActive("/servis")}
  style={{
    backgroundColor: isLinkActive("/servis") ? "#faca15" : "",
    padding: isLinkActive("/servis") ? "0.5rem 0.5rem" : "0.5rem"
  }}
  className={`h-full ${isLinkActive("/servis") ? "font-extrabold" : ""} md:-mr-7`}
>
<p
    className={`text-white ${
      isLinkActive("/servis") ? "hover:text-white" : "hover:text-[#faca15]"
    }`}
  >
    SERVICE
  </p>
</Navbar.Link>

<Navbar.Link
  href="/work"
  active={isLinkActive("/work")}
  style={{
    backgroundColor: isLinkActive("/work") ? "#faca15" : "",
    padding: isLinkActive("/work") ? "0.5rem 0.5rem" : "0.5rem"
  }}
  className={`h-full ${isLinkActive("/work") ? "font-extrabold" : ""} md:-mr-7`}
>
<p
    className={`text-white ${
      isLinkActive("/work") ? "hover:text-white" : "hover:text-[#faca15]"
    }`}
  >
    WORK
  </p>
</Navbar.Link>

<Navbar.Link
  href="/store"
  active={isLinkActive("/store")}
  style={{
    backgroundColor: isLinkActive("/store") ? "#faca15" : "",
    padding: isLinkActive("/store") ? "0.5rem 0.5rem" : "0.5rem"
  }}
  className={`h-full ${isLinkActive("/store") ? "font-extrabold" : ""} md:-mr-7`}
>
<p
    className={`text-white ${
      isLinkActive("/store") ? "hover:text-white" : "hover:text-[#faca15]"
    }`}
  >
    STORE
  </p>
</Navbar.Link>

<Navbar.Link
  href="/contact-us"
  active={isLinkActive("/contact-us")}
  style={{
    backgroundColor: isLinkActive("/contact-us") ? "#faca15" : "",
    padding: isLinkActive("/contact-us") ? "0.5rem 0.5rem" : "0.5rem"
  }}
  className={`h-full ${isLinkActive("/contact-us") ? "font-extrabold" : ""} md:-mr-7`}
>
<p
    className={`text-white ${
      isLinkActive("/contact-us") ? "hover:text-white" : "hover:text-[#faca15]"
    }`}
  >
    CONTACT US
  </p>
</Navbar.Link>

  <Navbar.Link className="flex items-center h-full">
    <LanguageSelector />
  </Navbar.Link>
</Navbar.Collapse>

      </Navbar>
    </>
  );
}
