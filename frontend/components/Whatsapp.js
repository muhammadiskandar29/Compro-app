import React, { useRef, useEffect } from "react";

export default function Whatsapp(params) {
  const imageRef = useRef();
  const divStyle = {
    backgroundColor: "purple",
  };
  useEffect(() => {
    window.addEventListener("scroll", (event) => {
      requestAnimationFrame(() => {
        const rotation = (window.scrollY / 1000) % Math.PI;

        imageRef.current.style.transform = `rotate(${rotation}rad)`;
      });
    });
  }, []);
  return (
    <>
      <div className="fixed z-[50] w-24 md:w-36 lg:w-44 right-[-2rem] bottom-4">
        <a href="https://api.whatsapp.com/send/?phone=6281292316996&text&type=phone_number&app_absent=0">
          <img
            id="ImageScroll"
            ref={imageRef}
            className="absolute z-10"
            src="/assets/CircleText.png"
          ></img>

          <img src="/assets/Whatsapp.png"></img>
        </a>
      </div>
    </>
  );
}
