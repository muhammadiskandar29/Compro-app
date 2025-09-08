import React, { useState } from "react";
import "public/i18n.js";
import { useTranslation } from "react-i18next";
import emailjs from 'emailjs-com'; // Import EmailJS

export default function ContactWhite() {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await emailjs.send(
        'service_p82obd6', // Your EmailJS service ID
        'template_x2ze4wa', // Your EmailJS template ID
        formData,
        '9cjngFuEqerp0ML5k' // Your EmailJS public key
      );
      alert('Email sent successfully!');
      setFormData({
        name: '',
        email: '',
        company: '',
        message: ''
      });
    } catch (error) {
      console.error('Error sending email:', error);
      alert('An error occurred while sending email. Please try again later.');
    }
  };

  return (
    <section className="w-auto h-auto -mt-2">
      <div className="">
        <img
          src="/assets/svg/separatorWhite.svg"
          className="mr-3 -mt-1 w-screen absolute z-[3]"
          alt="Hugearns Logo"
        />
      </div>
      <div className="lg:flex z-[-1] justify-between">
        <div className="w-full lg:w-2/4 text-white">
          <img
            src="/assets/ContactLeft.png"
            className="mr-3 w-screen min-h-screen object-cover"
            alt="Hugearns Logo"
            fill="cover"
          />
        </div>
        <div className="w-full lg:w-2/4 bg-navy block text-white pb-4">
          <article className="w-3/4 pt-2 lg:pt-[6rem] m-auto xl:pt-[10rem] text-xl">
            <h2 className="nano:text-base sm:text-xl md:text-2xl mb-4 lg:text-4xl m-auto nano:pt-4 font-bold">
              {t("contact1")} <br />
              {t("contact2")}{" "}
              <span className="text-kuning"> {t("contact3")} </span> <br />
              {t("contact4")}
            </h2>
          </article>

          <form onSubmit={handleSubmit} className="w-3/4 h-auto p-4 m-auto mt-2 bg-white/10 rounded-xl">
            <div className="mb-1">
              <label
                htmlFor="contact-name"
                className="block mb-1 text-sm font-normal text-white-900 dark:text-white"
              >
                {t("contact5")}
              </label>
              <input
                type="text"
                id="contact-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-0.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-sm-light"
                required
              />
            </div>
            <div className="mb-1">
              <label
                htmlFor="contact-email"
                className="block mb-1 text-sm font-normal text-white-900 dark:text-white"
              >
                {t("contact6")}
              </label>
              <input
                type="email"
                id="contact-email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-0.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-sm-light"
                required
              />
            </div>
            <div className="mb-1">
              <label
                htmlFor="contact-company"
                className="block mb-1 text-sm font-normal text-white-900 dark:text-white"
              >
                {t("contact7")}
              </label>
              <input
                type="text"
                id="contact-company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-0.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-sm-light"
                required
              />
            </div>
            <div className="mb-1">
              <label
                htmlFor="contact-message"
                className="block mb-1 text-sm font-normal text-white-900 dark:text-white"
              >
                {t("contact8")}
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-sm-light"
                required
              />
            </div>
            <button
              type="submit"
              className="text-gray-900 bg-kuning  border-white  border-4 focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 font-medium rounded-lg text-sm px-5 py-1.5 mt-4 mr-2 mb-1 dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700"
                >
                  <svg
                    width="96"
                    height="29"
                    viewBox="0 0 96 29"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5.77859 21.2C4.68526 21.2 3.63859 21.0467 2.63859 20.74C1.63859 20.42 0.84526 20.0133 0.258594 19.52L1.15859 17.5C1.71859 17.94 2.41193 18.3067 3.23859 18.6C4.06526 18.8933 4.91193 19.04 5.77859 19.04C6.51193 19.04 7.10526 18.96 7.55859 18.8C8.01193 18.64 8.34526 18.4267 8.55859 18.16C8.77193 17.88 8.87859 17.5667 8.87859 17.22C8.87859 16.7933 8.72526 16.4533 8.41859 16.2C8.11193 15.9333 7.71193 15.7267 7.21859 15.58C6.73859 15.42 6.19859 15.2733 5.59859 15.14C5.01193 15.0067 4.41859 14.8533 3.81859 14.68C3.23193 14.4933 2.69193 14.26 2.19859 13.98C1.71859 13.6867 1.32526 13.3 1.01859 12.82C0.711927 12.34 0.558594 11.7267 0.558594 10.98C0.558594 10.22 0.758594 9.52667 1.15859 8.9C1.57193 8.26 2.19193 7.75333 3.01859 7.38C3.85859 6.99333 4.91859 6.8 6.19859 6.8C7.03859 6.8 7.87193 6.90667 8.69859 7.12C9.52526 7.33333 10.2453 7.64 10.8586 8.04L10.0386 10.06C9.41193 9.68667 8.76526 9.41333 8.09859 9.24C7.43193 9.05333 6.79193 8.96 6.17859 8.96C5.45859 8.96 4.87193 9.04667 4.41859 9.22C3.97859 9.39333 3.65193 9.62 3.43859 9.9C3.23859 10.18 3.13859 10.5 3.13859 10.86C3.13859 11.2867 3.28526 11.6333 3.57859 11.9C3.88526 12.1533 4.27859 12.3533 4.75859 12.5C5.25193 12.6467 5.79859 12.7933 6.39859 12.94C6.99859 13.0733 7.59193 13.2267 8.17859 13.4C8.77859 13.5733 9.31859 13.8 9.79859 14.08C10.2919 14.36 10.6853 14.74 10.9786 15.22C11.2853 15.7 11.4386 16.3067 11.4386 17.04C11.4386 17.7867 11.2319 18.48 10.8186 19.12C10.4186 19.7467 9.79859 20.2533 8.95859 20.64C8.11859 21.0133 7.05859 21.2 5.77859 21.2ZM16.4167 12.82H23.3767V14.96H16.4167V12.82ZM16.6167 18.82H24.5167V21H14.0167V7H24.2367V9.18H16.6167V18.82ZM27.4152 21V7H29.5552L38.3352 17.78H37.2752V7H39.8552V21H37.7152L28.9352 10.22H29.9952V21H27.4152ZM43.6066 21V7H49.7266C51.2466 7 52.5799 7.29333 53.7266 7.88C54.8732 8.46667 55.7666 9.28 56.4066 10.32C57.0466 11.36 57.3666 12.5867 57.3666 14C57.3666 15.4 57.0466 16.6267 56.4066 17.68C55.7666 18.72 54.8732 19.5333 53.7266 20.12C52.5799 20.7067 51.2466 21 49.7266 21H43.6066ZM46.2066 18.8H49.6066C50.6599 18.8 51.5666 18.6 52.3266 18.2C53.0999 17.8 53.6932 17.24 54.1066 16.52C54.5332 15.8 54.7466 14.96 54.7466 14C54.7466 13.0267 54.5332 12.1867 54.1066 11.48C53.6932 10.76 53.0999 10.2 52.3266 9.8C51.5666 9.4 50.6599 9.2 49.6066 9.2H46.2066V18.8Z"
                      fill="black"
                    />
                    <path
                      d="M92.4034 14.5C92.4032 14.8222 92.3148 15.1385 92.1472 15.4165C91.9796 15.6944 91.7389 15.924 91.4497 16.0815L71.7631 26.797C71.4324 26.9793 71.052 27.0582 70.6736 27.0229C70.2952 26.9876 69.9371 26.8399 69.6481 26.5999C69.3564 26.363 69.1469 26.0445 69.048 25.6877C68.9492 25.3309 68.9658 24.9532 69.0957 24.606L72.476 15.4063H81.2583C81.5056 15.4063 81.7427 15.3108 81.9176 15.1408C82.0925 14.9709 82.1907 14.7404 82.1907 14.5C82.1907 14.2597 82.0925 14.0292 81.9176 13.8592C81.7427 13.6893 81.5056 13.5938 81.2583 13.5938H72.476L69.0957 4.3941C68.968 4.0466 68.9525 3.66949 69.0512 3.31319C69.1499 2.95689 69.3582 2.63836 69.6481 2.40017C69.9381 2.16199 70.2959 2.01549 70.6738 1.98026C71.0518 1.94504 71.4317 2.02276 71.763 2.20304L91.4498 12.9185C91.7389 13.0761 91.9796 13.3057 92.1472 13.5836C92.3148 13.8616 92.4032 14.1779 92.4034 14.5Z"
                      fill="black"
                    />
                  </svg>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
