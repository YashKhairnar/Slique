export default function Footer() {
    return (
      <footer className="bg-[#D8CAAD] py-10 px-6 border-t border-gray-300 shadow-inner mx-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Quick Links */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-xl font-semibold text-gray-800">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#services" className="text-sm text-gray-600 hover:text-gray-800">Services</a></li>
              <li><a href="#about" className="text-sm text-gray-600 hover:text-gray-800">About Us</a></li>
              <li><a href="#contact" className="text-sm text-gray-600 hover:text-gray-800">Contact</a></li>
              <li><a href="#faq" className="text-sm text-gray-600 hover:text-gray-800">FAQs</a></li>
            </ul>
          </div>
  
          {/* Contact Section */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-xl font-semibold text-gray-800">Contact Us</h4>
            <p className="text-sm text-gray-600">Email: support@gluck.com</p>
            <p className="text-sm text-gray-600">Phone: +1 (555) 123-4567</p>
            <p className="text-sm text-gray-600">Address: 123 Main Street, Anytown, USA</p>
          </div>
  
          {/* Social Media */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-xl font-semibold text-gray-800">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#facebook" className="text-black text-2xl hover:text-gray-800">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#twitter" className="text-[#C8AE7E] text-2xl hover:text-gray-800">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#instagram" className="text-[#C8AE7E] text-2xl hover:text-gray-800">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#linkedin" className="text-[#C8AE7E] text-2xl hover:text-gray-800">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>
        </div>
  
        {/* Bottom Bar */}
        <div className="mt-10 border-t border-gray-300 pt-6 text-center text-sm text-gray-600">
          © {new Date().getFullYear()} Glück. All rights reserved.
        </div>
      </footer>
    );
  }
  