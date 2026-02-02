import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { getBestSellers, getRandomProducts } from "@/lib/api";
import Card from "@/components/Card";

export default async function Home() {
  const featuredProducts = await getRandomProducts();
  const bestSeller = await getBestSellers();

  return (
    <div className="pt-8">
      <main>
        <div className="hero min-h-screen relative bg-cover bg-center" style={{ backgroundImage: "url('cover.jpg')", }}>
          <div className="absolute inset-0" style={{ backgroundColor: "rgba(0,0,0,0.9)" }}></div>
          <div className="hero-content relative z-10 text-center text-white">
            <div className="max-w-lg">
              <h1 className="mb-5 text-5xl font-bold">
                A Smarter Way to <span style={{ color: "var(--secondaryColor)" }}>Shop Online</span>
              </h1>
              <p className="mb-5">
                Browse a wide range of products across diverse categories, thoughtfully organized to deliver convenience, quality, and a smooth shopping experience you can trust.
              </p>
              <Link href="/products">
                <button className="btn btn-soft btn-accent flex items-center gap-2 mx-auto">
                  <ShoppingBag size={20} /> Shop Now
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Featured Products Section */}
        <div className="py-20 bg-gray-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-3 text-gray-700">
                Featured <span style={{ color: "var(--primaryColor)" }}>Products</span>
              </h2>
              <p className="text-gray-500 max-w-xl mx-auto">
                Discover our handpicked selection of top-quality products, chosen to deliver value, reliability, and everyday convenience.
              </p>
            </div>
            <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((product) => (
                <Card
                  key={product.id}
                  product={product}
                  cardBg="#F0FDFA"
                  imgBg="var(--lightColor)"
                  action="View Details"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Best Sellers Section */}
        <div className="py-20" style={{ background: "var(--secondaryColor)" }}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-3 text-gray-700">
                Best <span style={{ color: "var(--primaryColor)" }}>Sellers</span>
              </h2>
              <p className="text-gray-500 max-w-xl mx-auto">
                Our top-selling products that customers love the most. Trusted for quality, performance, and great value.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
              {bestSeller.map((product) => (
                <Card
                  key={product.id}
                  product={product}
                  cardBg="#F3F4F6"
                  imgBg="var(--lightColor)"
                  action="View Details"
                />
              ))}
            </div>
          </div>
        </div>

        {/* About Us Section */}
        <div className="py-30 bg-teal-50">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <div className="card shadow-md hover:shadow-lg transition rounded-xl overflow-hidden">
                <figure className="p-4">
                  <img
                    src="cover.jpg"
                    alt="About Us"
                    className="rounded-lg object-cover w-full h-100 transform hover:scale-102 transition duration-300"
                  />
                </figure>
              </div>
            </div>
            <div className="md:w-1/2 text-center md:text-left">
              <h2 className="text-4xl font-bold mb-4 text-gray-700">
                About <span style={{ color: "var(--primaryColor)" }}>Us</span>
              </h2>
              <p className="text-gray-500 mb-6">
                Yumi is your trusted online store, offering a wide selection of products across multiple categories.
                Our mission is to provide a seamless shopping experience, combining quality, value, and convenience for every customer.
              </p>
              <p className="text-gray-500">
                From everyday essentials to trending items, we carefully curate our collection to meet your needs and lifestyle.
                Shop with confidence knowing that every product is chosen with care and backed by our commitment to excellence.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
