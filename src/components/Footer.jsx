export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10">
      <div className="max-w-7xl mx-auto px-8 text-center">
        
        <h2 className="text-2xl font-bold text-white mb-4">
          MyLogo
        </h2>

        <p className="mb-6">
          Premium real estate solutions for modern living.
        </p>

        <div className="border-t border-gray-700 pt-4 text-sm">
          © {new Date().getFullYear()} MyLogo. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
