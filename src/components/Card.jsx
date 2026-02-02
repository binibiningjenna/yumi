import Link from "next/link";

export default function Card({ product, cardBg = "white", imgBg = "white", action }) {
  return (
    <div className="card shadow-lg hover:shadow-2xl transition-all rounded-xl overflow-hidden" style={{ background: cardBg }} >
      <div className="relative overflow-hidden h-56">
        <img src={product.thumbnail} alt={product.title} className="p-4 w-full h-full object-cover transform hover:scale-105 transition duration-300" style={{ background: imgBg }} />
        {product.discountPercentage > 0 && <span className="absolute top-3 left-3 bg-red-700 text-white text-xs font-bold px-2 py-1 rounded">-{product.discountPercentage.toFixed(0)}%</span>}
      </div>

      <div className="p-4 flex flex-col justify-between h-56">
        <div className="flex justify-between items-start">
          <h3 className="text-gray-800 font-semibold text-lg leading-snug line-clamp-2">{product.title}</h3>
          <div className="flex items-center text-sm text-gray-700">
            <span className="text-lg text-yellow-400 mr-1">★</span>
            <span>{product.rating.toFixed(1)}</span>
          </div>
        </div>

        <p className="text-gray-500 text-sm mt-2 line-clamp-3">{product.description}</p>
        
        <div className="flex justify-between items-center mt-4">
          <div className="flex flex-col">
            <span className="text-lg font-bold text-gray-800">${Math.round(product.price).toLocaleString()}</span>
            <span className={`text-xs font-medium mt-1 ${product.stock > 5 ? "text-green-600" : "text-red-600"}`}>{product.availabilityStatus}</span>
          </div>

          <Link href={`/productDetails/${product.id}`}>
            <button className="btn btn-sm btn-primary">{action}</button>
          </Link>
        </div>
      </div>
    </div>
  );
}
