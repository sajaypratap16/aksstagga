/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    const legacy = {
      "/somanjali-collection": "/collections/somanjali",
      "/somanjali-collection/jab-we-met": "/collections/somanjali",
      "/somanjali-collection/reckless-youth": "/collections/somanjali",
      "/journey-from-adolescence-to-adulthood": "/collections",
      "/journey-from-adolescence-to-adulthood/c-adolescence": "/collections",
      "/journey-from-adolescence-to-adulthood/c-maturity": "/collections",
      "/journey-from-adolescence-to-adulthood/c-emerging-adults": "/collections",
      "/bonds-and-festivities": "/collections",
      "/bonds-and-festivities/c-sibling-bond": "/collections",
      "/bonds-and-festivities/c-three-musketeers": "/collections",
      "/bonds-and-festivities/c-chacha-bhatija": "/collections",
      "/bonds-and-festivities/c-besties": "/collections",
      "/cat-mens-wear": "/categories/menswear",
      "/cat-womens-wear": "/categories/womenswear",
      "/cat-boys-wear": "/categories/family",
      "/cat-girls-wear": "/categories/family",
      "/blog": "/journal",
      "/bespoke-products": "/contact",
      "/press-lounge": "/journal",
      "/get-to-know-us": "/atelier",
      "/aksstagga-story": "/atelier",
      "/our-values": "/atelier",
      "/our-craft": "/#craftsmanship",
      "/fabrics": "/#craftsmanship",
      "/contact-us": "/contact",
    };
    return Object.entries(legacy).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
