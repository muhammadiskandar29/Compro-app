import React from "react";
import { Navbar } from "flowbite-react";
export default function Navigations({ data }) {
  return (
    <>
      <Navbar
        fluid={true}
        className={
          data == true
            ? "w-screen top-0  bg-navy  z-50"
            : "w-screen top-0 sticky bg-navy  z-50"
        }
      >
        <Navbar.Brand href="https://hugearns.com/">
          <figure>
            <img
              src="/assets/Logo.svg"
              className="mr-3 h-7 "
              alt="Hugearns Logo"
            />
          </figure>
        </Navbar.Brand>
        <Navbar.Toggle />
      </Navbar>
    </>
  );
}
