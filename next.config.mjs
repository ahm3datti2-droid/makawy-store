/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // صور المنتجات من Supabase Storage (bucket product-images)
    remotePatterns: [{ protocol: "https", hostname: "**.supabase.co" }],
  },
};

export default nextConfig;
