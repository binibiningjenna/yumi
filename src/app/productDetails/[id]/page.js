"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Star, Minus, Plus, ShoppingCart } from "lucide-react";
import { getProductById } from "@/lib/api";

export default function ProductDetailPage() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [mainImage, setMainImage] = useState("");

    useEffect(() => {
        async function loadProduct() {
            const data = await getProductById(id);
            setProduct(data);
            setMainImage(data.images[0]);
        }
        loadProduct();
    }, [id]);

    if (!product) {
        return <p className="text-center py-10">Loading product...</p>;
    }

    const discountedPrice = (
        product.price - product.price * (product.discountPercentage / 100)
    ).toFixed(2);

    return (
        <div className="max-w-7xl mx-auto px-4 py-8 space-y-4 pt-30">
            <p className="text-sm text-gray-500 mb-4">
                <a href="/" className="hover:underline text-gray-600">Home</a> &gt;{" "}
                <a href="/products" className="hover:underline text-gray-600">Products</a> &gt;{" "}
                <span className="capitalize">{product.category}</span> &gt;{" "}
                <span className="font-medium text-gray-700">{product.title}</span>
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white p-6 rounded-2xl shadow-md">
                <div className="space-y-4">
                    <img
                        src={mainImage}
                        alt={product.title}
                        className="w-full h-[550px] object-cover rounded-xl border border-gray-200"
                    />

                    <div className="flex gap-4">
                        {product.images.map((img, idx) => (
                            <img
                                key={idx}
                                src={img}
                                alt={`Thumbnail ${idx + 1}`}
                                className="w-24 h-24 object-cover rounded-xl border border-gray-200 hover:opacity-80 cursor-pointer"
                                onClick={() => setMainImage(img)}
                            />
                        ))}
                    </div>
                </div>
                 
                <div className="flex flex-col space-y-4">
                    <h1 className="text-3xl font-bold text-gray-600">{product.title}</h1>
                    <p className="text-gray-700 text-sm">{product.description}</p>

                    <div className="flex items-center gap-2 text-yellow-500 text-sm">
                        <Star />
                        <span className="font-medium text-gray-700">{product.rating.toFixed(1)}</span>
                        <span className="text-gray-400">({product.reviews.length} reviews)</span>
                    </div>

                    <p className="text-gray-700 text-sm">Brand: {product.brand}</p>

                    <div className="flex items-baseline gap-3">
                        <p className="text-2xl font-bold text-gray-700">${discountedPrice}</p>
                        {product.discountPercentage > 0 && (
                            <>
                                <p className="line-through text-gray-400 text-sm">${product.price}</p>
                                <p className="text-sm text-green-600 font-medium">
                                    -{product.discountPercentage.toFixed(0)}% OFF
                                </p>
                            </>
                        )}
                    </div>

                    <p className="text-gray-700 text-sm">
                        Stock: {product.stock} {product.stock > 0 ? "left" : "out of stock"}
                    </p>

                    <div className="flex items-center gap-3 mt-2">
                        <button
                            className="border border-gray-300 p-2 rounded-lg hover:bg-gray-100 text-gray-400"
                            onClick={() => setQuantity(Math.max(quantity - 1, 1))}
                        >
                            <Minus size={16} />
                        </button>
                        <span className="font-medium text-gray-700">{quantity}</span>
                        <button
                            className="border border-gray-300 p-2 rounded-lg hover:bg-gray-100 text-gray-400"
                            onClick={() => setQuantity(quantity + 1)}
                        >
                            <Plus size={16} />
                        </button>

                        <button className="ml-4 flex items-center gap-2 px-4 py-2 btn btn-soft btn-accent rounded-xl transition text-sm">
                            <ShoppingCart size={16} /> Add to Cart
                        </button>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-6 mb-10">
                <h2 className="text-md font-semibold text-gray-700 mb-4">
                    Customer Reviews ({product.reviews.length})
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {product.reviews.map((review, idx) => (
                        <div key={idx} className="border border-gray-200 rounded-xl p-3 flex flex-col gap-1">
                            <div className="flex items-center justify-between">
                                <p className="font-medium text-gray-700 text-sm">{review.reviewerName}</p>
                                <div className="flex items-center text-yellow-500 text-sm">
                                    {Array.from({ length: Math.round(review.rating) }).map((_, i) => (
                                        <Star key={i} size={14} />
                                    ))}
                                </div>
                            </div>
                            <p className="text-gray-600 text-sm">{review.comment}</p>
                            <p className="text-gray-400 text-xs">{new Date(review.date).toLocaleDateString()}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
