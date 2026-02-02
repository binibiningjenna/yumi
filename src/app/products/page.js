"use client";

import { Search, Tag, Box, DollarSign } from "lucide-react";
import { useState, useEffect } from "react";
import Card from "@/components/Card";
import {
  getCategoryList,
  getBrandListByCategory,
  getFilteredProducts,
} from "@/lib/api";

const ITEMS_PER_PAGE = 16;
const PAGE_WINDOW = 3;

export default function ProductPage() {
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [hasFetched, setHasFetched] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    async function fetchInitialData() {
      setCategories(await getCategoryList());
      setProducts(await getFilteredProducts());
    }
    fetchInitialData();
  }, []);

  useEffect(() => {
    async function fetchBrands() {
      if (selectedCategory) {
        const brandList = await getBrandListByCategory(selectedCategory);
        setBrands(brandList);
      } else {
        setBrands([]);
      }
      setSelectedBrand("");
    }
    fetchBrands();
  }, [selectedCategory]);

  useEffect(() => {
    const timeout = setTimeout(async () => {
      const data = await getFilteredProducts({
        search,
        category: selectedCategory,
        brand: selectedBrand,
        maxPrice,
      });

      setProducts(data);
      setHasFetched(true);
    }, 300);

    return () => clearTimeout(timeout);
  }, [search, selectedCategory, selectedBrand, maxPrice]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, selectedCategory, selectedBrand, maxPrice]);

  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);
  const paginatedProducts = products.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const getVisiblePages = () => {
    let start = Math.max(
      1,
      currentPage - Math.floor(PAGE_WINDOW / 2)
    );

    let end = start + PAGE_WINDOW - 1;

    if (end > totalPages) {
      end = totalPages;
      start = Math.max(1, end - PAGE_WINDOW + 1);
    }

    return Array.from(
      { length: end - start + 1 },
      (_, i) => start + i
    );
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-6 pt-30">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold mb-3 text-gray-700">
            Explore Our{" "}
            <span style={{ color: "var(--primaryColor)" }}>Products</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto mb-10">
            Discover a curated selection of high-quality products tailored to
            your needs. Filter by category, brand, or price to find exactly what
            you’re looking for.
          </p>
        </div>

        <div className="shadow-lg rounded-2xl p-6 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 bg-white">

          {/* Search */}
          <div className="flex items-center w-full md:col-span-3 lg:col-span-1 bg-teal-50 rounded-xl border border-teal-200 hover:shadow-md transition h-12">
            <Search className="text-gray-500 mx-4" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full text-gray-600 placeholder-gray-500 h-full"
            />
          </div>

          {/* Category */}
          <div className="flex items-center w-full bg-teal-50 rounded-xl border border-teal-200 hover:shadow-md transition h-12">
            <Tag className="text-gray-500 mx-4" />
            <select
              className="select select-ghost w-full text-gray-500 h-full bg-teal-50 rounded-xl outline-none"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category.slug} value={category.slug}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          {/* Brand */}
          <div className="flex items-center w-full bg-teal-50 rounded-xl border border-teal-200 hover:shadow-md transition h-12">
            <Box className="text-gray-500 mx-4" />
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="select select-ghost w-full text-gray-500 h-full bg-teal-50 rounded-xl outline-none"
              disabled={!brands.length}
            >
              <option key="all" value="">All Brands</option>
              {brands.map((brand, idx) => (
                <option key={`${brand}-${idx}`} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>

          {/* Price Filter */}
          <div className="flex items-center w-full bg-teal-50 rounded-xl border border-teal-200 hover:shadow-md transition h-12">
            <DollarSign className="text-gray-500 mx-4" />
            <input
              type="text"
              placeholder="Max Price ₱"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-full text-gray-700 placeholder-gray-500 h-full bg-teal-50 rounded-xl"
            />
          </div>
        </div>

        <div className="pt-10 pb-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {paginatedProducts.length > 0 ? (
            paginatedProducts.map((product) => (
              <Card
                key={product.id}
                product={product}
                cardBg="white"
                imgBg="white"
                action="View Details"
              />
            ))
          ) : (
            hasFetched && (
              <div className="col-span-full text-center text-gray-500 py-10">
                No products found <br />
                Try adjusting your search or filters
              </div>
            )
          )}
        </div>

        {totalPages > 1 && (
          <>
            <div className="flex justify-center items-center gap-2 my-3">
              <button
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 rounded-xl border border-teal-800 text-teal-800
                   hover:bg-teal-800 hover:text-white disabled:opacity-40 transition"
              >
                Prev
              </button>

              {getVisiblePages().map((page) => {
                const active = page === currentPage;

                return (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 rounded-xl font-medium transition
                     ${active
                        ? "bg-teal-800 text-white shadow-md"
                        : "border border-teal-700 text-teal-800 hover:bg-teal-800 hover:text-white"
                      }`}
                  >
                    {page}
                  </button>
                );
              })}

              <button
                onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 rounded-xl border border-teal-800 text-teal-800
                   hover:bg-teal-800 hover:text-white disabled:opacity-40 transition"
              >
                Next
              </button>
            </div>

            {/* Page Indicator */}
            <p className="text-center text-gray-500 text-sm mb-16">
              Page {currentPage} of {totalPages}
            </p>
          </>
        )}
      </div>
    </>
  );
}
