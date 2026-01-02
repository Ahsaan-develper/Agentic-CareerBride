export default function Footer() {
  return (
    <footer className="bg-[#1B3C53] fade-in text-[#D2C1B6] py-10 mt-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">AI CareerBridge</h2>
          <p className="text-sm">
            Empowering your career with intelligent job matching.  
            Let AI find the perfect job for you.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-blue-400 transition-colors">Home</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">About</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Find Jobs</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Contact</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-blue-400 transition-colors">🌐</a>
            <a href="#" className="hover:text-blue-400 transition-colors">🐦</a>
            <a href="#" className="hover:text-blue-400 transition-colors">📘</a>
            <a href="#" className="hover:text-blue-400 transition-colors">💼</a>
          </div>
        </div>
      </div>

      <div className="text-center text-sm text-gray-500 mt-10 border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} AI Job Finder — All rights reserved.
      </div>
    </footer>
  );
}
