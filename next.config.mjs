/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Add this line!
  images: {
    unoptimized: true, // Also add this to handle images in static mode
  },
};

export default nextConfig;