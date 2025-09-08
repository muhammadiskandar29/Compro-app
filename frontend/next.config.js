/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
};

// next.config.js

module.exports = {
  async rewrites() {
    return [
      {
        source: '/send-email',
        destination: '/api/sendEmail'
      }
    ];
  }
};


module.exports = nextConfig;
// env: {
//   dev: "http://localhost:3000",
//   server: "http://localhost:3000",
// },
// };
