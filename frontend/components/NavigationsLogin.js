import React from "react";
import { Navbar } from "flowbite-react";
export default function NavigationsLogin({ data }) {
  return (
    <>
      <Navbar
        fluid={true}
        className={
          data == true
            ? "w-screen top-0  bg-navy  z-10"
            : "w-screen top-0 sticky bg-transparent  z-10"
        }
      >
        <Navbar.Brand href="/">
          <figure>
            <img
              src="assets/LogoTrans.svg"
              className="mr-3 h-7 "
              alt="Hugearns Logo"
            />
          </figure>
        </Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse className="">
          <Navbar.Link href="/about-us" className="-mr-5">
            <p className="text-white active:text-white">ABOUT US</p>
          </Navbar.Link>
          <Navbar.Link href="/servis" active={true} className="-mr-5">
            <p className="text-white active:text-white">SERVICES</p>
          </Navbar.Link>
          <Navbar.Link href="/work" active={true} className="-mr-5">
            <p className="text-white active:text-white">WORK</p>
          </Navbar.Link>
          <Navbar.Link href="/store" active={true} className="-mr-5">
            <p className="text-white active:text-white">SHOP</p>
          </Navbar.Link>
          <Navbar.Link href="/contact-us" active={true} className="-mr-7">
            <p className="text-white active:text-white">CONTACT</p>
          </Navbar.Link>

          <Navbar.Link active={true}>
            <button className="flex ">
              <svg
                width="32"
                height="32"
                className="mx-2"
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
              <p>EN</p>
            </button>
          </Navbar.Link>
        </Navbar.Collapse>
      </Navbar>
    </>
  );
}
