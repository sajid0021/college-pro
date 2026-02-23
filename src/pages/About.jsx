import Header from "../components/Header";
import Footer from "../components/Footer";

export default function About() {
  return (
    <>
      <Header />

      <div className="min-h-screen flex items-center justify-center bg-gray-100 pt-20">
        <h2 className="text-4xl font-bold">About Page</h2>
      </div>

      <Footer />
    </>
  );
}
