import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">OFM</span>
              </div>
              <h3 className="text-lg font-semibold">Province of San Antonio de Padua</h3>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              Serving the Church and the people of God in the Philippines through the Franciscan charism of fraternity, simplicity, and minority.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-gray-400 hover:text-blue-500 cursor-pointer" />
              <Twitter className="h-5 w-5 text-gray-400 hover:text-blue-400 cursor-pointer" />
              <Instagram className="h-5 w-5 text-gray-400 hover:text-pink-500 cursor-pointer" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="text-gray-300 hover:text-white">About Us</Link></li>
              <li><Link to="/formation" className="text-gray-300 hover:text-white">Formation</Link></li>
              <li><Link to="/evangelization" className="text-gray-300 hover:text-white">Evangelization</Link></li>
              <li><Link to="/news" className="text-gray-300 hover:text-white">News</Link></li>
              <li><Link to="/documents" className="text-gray-300 hover:text-white">Documents</Link></li>
              <li><Link to="/donation" className="text-gray-300 hover:text-white">Donation</Link></li>
            </ul>
          </div>

          {/* Formation Houses */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Formation Houses</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Postulancy - Minglanilla, Cebu</li>
              <li>Novitiate - Ormoc City</li>
              <li>Aspirancy - Calbayog City, Samar</li>
              <li>Provincial House - Labangon, Cebu City</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-brown-500" />
                <span className="text-gray-300">Labangon, Cebu City, Philippines</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-brown-500" />
                <span className="text-gray-300">+63 (32) XXX-XXXX</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-brown-500" />
                <span className="text-gray-300">info@ofmsanantonio.ph</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 Province of San Antonio de Padua - Philippines. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}