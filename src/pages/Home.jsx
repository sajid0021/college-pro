import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Home({ name, Field }) {
  

  return (
    <>
      <Header />

      <section
        className="h-screen bg-cover bg-center relative"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center items-center h-full text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Find Your Dream Home - {name}
          </h1>

          <h3 className="text-2xl text-white mb-4">{Field}</h3>

          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl">
            Discover luxury properties, modern apartments, and beautiful homes
            in prime locations.
          </p>

          <button className="bg-yellow-400 text-black px-8 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition mb-10">
            Explore Properties
          </button>

          {/* TABLE START */}
          
        {/*<div className="bg-white/90 p-6 rounded-xl shadow-xl backdrop-blur-md">
            <table className="table-auto border-collapse w-96 text-black">
              <thead>
                <tr className="bg-yellow-400">
                  <th className="border px-4 py-2">S.No</th>
                  <th className="border px-4 py-2">Name</th>
                  <th className="border px-4 py-2">Email</th>
                </tr>
              </thead>
            </table>}
          </div>
          {/* TABLE END */}
        </div>
      </section>
<br/>
<br/>
<br/>


      <Footer />
    </>
  );
}
