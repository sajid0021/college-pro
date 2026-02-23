import axios from "axios";
import { useEffect, useState } from "react";

export default function Products() {

  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [mainImage, setMainImage] = useState("");

  /* ================= FETCH PRODUCTS ================= */
  useEffect(() => {
    axios.get("https://dummyjson.com/products?limit=100")
      .then(res => setProducts(res.data.products));
  }, []);

  /* ================= PRODUCT DETAILS ================= */
  if (selectedProduct) {
    return (
      <div className="bg-gray-100 min-h-screen p-6">

        <button
          onClick={() => {
            setSelectedProduct(null);
            setMainImage("");
          }}
          className="mb-6 text-blue-600 font-semibold"
        >
          ← Back to Products
        </button>

        <div className="bg-white p-6 rounded-lg shadow grid md:grid-cols-2 gap-10">

          {/* LEFT IMAGES */}
          <div>
            <img
              src={mainImage || selectedProduct.thumbnail}
              className="w-full h-96 object-contain border rounded"
            />

            <div className="flex gap-3 mt-4 overflow-x-auto">
              {selectedProduct.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  onClick={() => setMainImage(img)}
                  className="w-20 h-20 object-contain border rounded cursor-pointer hover:scale-105"
                />
              ))}
            </div>
          </div>

          {/* RIGHT DETAILS */}
          <div>
            <h1 className="text-2xl font-bold">{selectedProduct.title}</h1>

            <p className="text-gray-600 mt-4">{selectedProduct.description}</p>

            <p className="text-green-600 mt-3 font-semibold">
              {selectedProduct.rating} ★ Rating
            </p>

            <h2 className="text-3xl font-bold mt-4">₹{selectedProduct.price}</h2>

            <div className="flex gap-4 mt-6">
              <button className="bg-yellow-500 text-white px-6 py-3 rounded hover:bg-yellow-600">
                Add To Cart
              </button>

              <button className="bg-orange-600 text-white px-6 py-3 rounded hover:bg-orange-700">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ================= PRODUCTS HOME PAGE ================= */
  return (
    <div className="bg-gray-100 min-h-screen">

      {/* ===== BANNER ===== */}
      <div className="bg-white p-4 shadow">
        <img
          src="https://rukminim2.flixcart.com/fk-p-flap/1600/270/image/9a64f8c7b6c1e5b2.jpg?q=20"
          className="w-full rounded"
        />
      </div>

      {/* ===== CATEGORY ICONS ===== */}
      <div className="bg-white mt-4 p-4 grid grid-cols-4 md:grid-cols-8 gap-6 text-center text-sm font-medium">

        {["Mobiles","Electronics","Fashion","Appliances","Beauty","Toys","Furniture","Grocery"]
          .map((cat,i)=>(
            <div key={i} className="flex flex-col items-center cursor-pointer hover:text-blue-600">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                🛍️
              </div>
              <span className="mt-2">{cat}</span>
            </div>
        ))}
      </div>

      {/* ===== PRODUCTS GRID ===== */}
      <div className="p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">

        {products.map((item) => (
          <div
            key={item.id}
            onClick={() => {
              setSelectedProduct(item);
              setMainImage(item.thumbnail);
              window.scrollTo(0,0);
            }}
            className="bg-white rounded-lg shadow hover:shadow-xl transition p-4 cursor-pointer"
          >

            <div className="flex justify-center">
              <img src={item.thumbnail} className="h-40 object-contain" />
            </div>

            <span className="bg-green-600 text-white text-xs px-2 py-1 rounded mt-3 inline-block">
              {item.rating} ★
            </span>

            <h2 className="text-sm font-medium mt-2 line-clamp-2">
              {item.title}
            </h2>

            <p className="font-bold mt-2">₹{item.price}</p>

          </div>
        ))}

      </div>
    </div>
  );
}