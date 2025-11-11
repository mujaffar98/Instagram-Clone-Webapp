import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">SI</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">SPAC INFOSERV</h3>
                <p className="text-xs text-blue-400">Total IT Solution Provider</p>
              </div>
            </div>
            <p className="text-sm mb-4 max-w-md">
              Your trusted partner in Networking, Security & IT Infrastructure Solutions. 
              Empowering businesses with reliable, secure, and innovative IT solutions.
            </p>
            <div className="space-y-2 text-sm">
              <p>📞 +91 8600020066</p>
              <p>📧 Info@spacinfoserv.com</p>
              <p>🏢 Umang Plaza, Sambhaji Stadium Rd, Nashik, MH 422009</p>
              <p>🧾 GST: 27AXQPK0569H1Z2</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-blue-400 transition-colors">Services</Link></li>
              <li><Link href="/career" className="hover:text-blue-400 transition-colors">Career</Link></li>
              <li><Link href="/contact" className="hover:text-blue-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm">
              <li>Network Integration</li>
              <li>CCTV Solutions</li>
              <li>Firewall Security</li>
              <li>Cloud Backup</li>
              <li>IT Infrastructure</li>
              <li>AMC Services</li>
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm mb-4 md:mb-0">
            © 2025 SPAC INFOSERV. All Rights Reserved. Designed with ❤️ by SPAC INFOSERV Team.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
              <span className="text-sm">f</span>
            </a>
            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
              <span className="text-sm">in</span>
            </a>
            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
              <span className="text-sm">ig</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
