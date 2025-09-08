/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./node_modules/flowbite/**/*.js",
    "./node_modules/flowbite-react/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
   screens: {
      nano: "100px",
      sm: "640px ",
      // => @media (min-width: 576px) { ... }

       md: "768px ",
      // => @media (min-width: 960px) { ... }

       lg: "1024px",
      // => @media (min-width: 1440px) { ... }

      xml: "1280px",
      // => @media (min-width: 1440px) { ... }

      xl: "1440px",
      // => @media (min-width: 1440px) { ... }

    },
    extend: {
      width: {
        "10/100": "10%",
        "40/100": "40%",
        "60/100": "60%",
      },
      colors: {
        kuning: "#EFD809 !important",
        navy: "#0C0D66 !important",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-100%)" },
        },
        marquee2: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0%)" },
        },
      },
      animation: {
        "marquee-infinite": "marquee 20s linear infinite",
        "marquee-infinite2": "marquee2 20s linear infinite",
      },
      
        fontSize: {
          'xxs': '0.5rem', 
          'xxxs': '0.45rem', 
        
      },
      
      textShadow: {
        'white': '1px 1px 2px rgba(255, 255, 255, 1)',
      },
    },
    
  },
  plugins: [
    require("flowbite/plugin"),
    function({ addUtilities }) {
      addUtilities({
        '.text-shadow-white': {
          textShadow: '0.0px 0.00px 0.5px rgba(255, 255, 255, 1)',
        },
      })
    }
  ],
  modules: {
    // Enable CSS modules
    auto: true,
  },
};
