import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8 px-4 md:px-8 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Company info */}
          <div className="flex flex-col">
            <Link href="/" className="mb-6">
              <Image
                src="/logo.png"
                alt="Logo"
                width={120}
                height={40}
                className="w-32 h-10 object-contain"
              />
            </Link>
            <p className="text-gray-400 mb-6">
              Providing quality products and exceptional service since 2010. Your trusted e-commerce destination for all your needs.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col">
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-400 hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="flex flex-col">
            <h3 className="text-lg font-semibold mb-6">Customer Service</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/track-order" className="text-gray-400 hover:text-white transition-colors">
                  Track Order
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-gray-400 hover:text-white transition-colors">
                  Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="text-gray-400 hover:text-white transition-colors">
                  Shipping & Delivery
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="text-gray-400 hover:text-white transition-colors">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link href="/help" className="text-gray-400 hover:text-white transition-colors">
                  Help Center
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col">
            <h3 className="text-lg font-semibold mb-6">Newsletter</h3>
            <p className="text-gray-400 mb-4">
              Subscribe to our newsletter for updates on new products and exclusive offers.
            </p>
            <form className="flex flex-col space-y-4">
              <input
                type="email"
                placeholder="Your email address"
                className="px-4 py-2 rounded-md bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
              <button
                type="submit"
                className="bg-primary hover:bg-primary-dark text-white font-medium py-2 px-4 rounded-md transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Payment methods and copyright */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Your E-commerce Store. All rights reserved.
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-gray-400 text-sm mr-2">We accept:</span>
            <div className="flex space-x-2">
              <div className="bg-white p-1 rounded-sm">
                <svg className="w-8 h-5" viewBox="0 0 24 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21.639 1.605H2.361C1.758 1.605 1.268 2.095 1.268 2.698V12.302C1.268 12.905 1.758 13.395 2.361 13.395H21.639C22.242 13.395 22.732 12.905 22.732 12.302V2.698C22.732 2.095 22.242 1.605 21.639 1.605Z" fill="#3B6DBF"/>
                  <path d="M9.474 10.333L8.757 8.208L8.04 10.333H7.048L8.169 6.919H9.338L10.466 10.333H9.474ZM13.109 10.333H12.141V6.919H13.109V10.333ZM17.056 8.617C17.056 8.509 16.964 8.417 16.856 8.417H15.661V8.859H16.747V9.301H15.661V9.791H16.863C16.971 9.791 17.063 9.699 17.063 9.591V8.617H17.056ZM16.391 6.919C17.184 6.919 17.752 7.362 17.752 8.048V9.567C17.752 10.253 17.184 10.696 16.391 10.696H15.193V6.919H16.391ZM20.321 10.333H19.353V9.791H19.346C19.206 10.059 18.911 10.202 18.558 10.202C17.93 10.202 17.493 9.671 17.493 8.626C17.493 7.581 17.93 7.05 18.558 7.05C18.911 7.05 19.206 7.193 19.346 7.461H19.353V6.919H20.321V10.333ZM18.493 9.773C18.911 9.773 19.159 9.467 19.159 8.626C19.159 7.785 18.911 7.479 18.493 7.479C18.075 7.479 17.827 7.785 17.827 8.626C17.827 9.467 18.075 9.773 18.493 9.773Z" fill="white"/>
                  <path d="M5.75 7.05C5.119 7.05 4.625 7.581 4.625 8.333C4.625 9.085 5.119 9.616 5.75 9.616C6.381 9.616 6.875 9.085 6.875 8.333C6.875 7.581 6.381 7.05 5.75 7.05Z" fill="#FF9F00"/>
                  <path d="M6.031 10.333H5.463V9.791H5.456C5.316 10.059 5.021 10.202 4.668 10.202C4.04 10.202 3.603 9.671 3.603 8.626C3.603 7.581 4.04 7.05 4.668 7.05C5.021 7.05 5.316 7.193 5.456 7.461H5.463V5.667H6.431V10.333H6.031Z" fill="#FF9F00"/>
                </svg>
              </div>
              <div className="bg-white p-1 rounded-sm">
                <svg className="w-8 h-5" viewBox="0 0 24 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21.639 1.605H2.361C1.758 1.605 1.268 2.095 1.268 2.698V12.302C1.268 12.905 1.758 13.395 2.361 13.395H21.639C22.242 13.395 22.732 12.905 22.732 12.302V2.698C22.732 2.095 22.242 1.605 21.639 1.605Z" fill="#012169"/>
                  <path d="M11.987 10.333C13.827 10.333 15.32 8.84 15.32 7C15.32 5.16 13.827 3.667 11.987 3.667C10.147 3.667 8.654 5.16 8.654 7C8.654 8.84 10.147 10.333 11.987 10.333Z" fill="white"/>
                  <path d="M12.987 7.5H14.087L13.087 6.5L13.787 5.5H12.687L11.987 6.5L11.287 5.5H10.187L10.887 6.5L9.887 7.5H10.987L11.987 6.5L12.987 7.5Z" fill="#012169"/>
                  <path d="M12.987 7.5H14.087L13.087 6.5L13.787 5.5H12.687L11.987 6.5L11.287 5.5H10.187L10.887 6.5L9.887 7.5H10.987L11.987 6.5L12.987 7.5Z" fill="white"/>
                </svg>
              </div>
              <div className="bg-white p-1 rounded-sm">
                <svg className="w-8 h-5" viewBox="0 0 24 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21.639 1.605H2.361C1.758 1.605 1.268 2.095 1.268 2.698V12.302C1.268 12.905 1.758 13.395 2.361 13.395H21.639C22.242 13.395 22.732 12.905 22.732 12.302V2.698C22.732 2.095 22.242 1.605 21.639 1.605Z" fill="#ED0006"/>
                  <path d="M15.32 7C15.32 8.84 13.827 10.333 11.987 10.333C10.147 10.333 8.654 8.84 8.654 7C8.654 5.16 10.147 3.667 11.987 3.667C13.827 3.667 15.32 5.16 15.32 7Z" fill="#F9A000"/>
                  <path d="M12.654 7.5H14.254L13.154 6.5L13.954 5.5H12.354L11.987 6.5L11.62 5.5H10.02L10.82 6.5L9.72 7.5H11.32L11.987 6.5L12.654 7.5Z" fill="#ED0006"/>
                </svg>
              </div>
              <div className="bg-white p-1 rounded-sm">
                <svg className="w-8 h-5" viewBox="0 0 24 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21.639 1.605H2.361C1.758 1.605 1.268 2.095 1.268 2.698V12.302C1.268 12.905 1.758 13.395 2.361 13.395H21.639C22.242 13.395 22.732 12.905 22.732 12.302V2.698C22.732 2.095 22.242 1.605 21.639 1.605Z" fill="#002F70"/>
                  <path d="M15.32 7C15.32 8.84 13.827 10.333 11.987 10.333C10.147 10.333 8.654 8.84 8.654 7C8.654 5.16 10.147 3.667 11.987 3.667C13.827 3.667 15.32 5.16 15.32 7Z" fill="#007DD0"/>
                  <path d="M12.654 7.5H14.254L13.154 6.5L13.954 5.5H12.354L11.987 6.5L11.62 5.5H10.02L10.82 6.5L9.72 7.5H11.32L11.987 6.5L12.654 7.5Z" fill="#002F70"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}