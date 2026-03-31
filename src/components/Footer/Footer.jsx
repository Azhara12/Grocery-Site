import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";

const Footer = () => {
  const socialLinks = [
    { icon: <FaFacebookF />, path: "#" },
    { icon: <FaTwitter />, path: "#" },
    { icon: <FaInstagram />, path: "#" },
    { icon: <FaLinkedinIn />, path: "#" },
  ];

  return (
    <footer className="bg-zinc-950 text-white pt-24 pb-12">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Section */}
          <div className="space-y-8">
            <Link to="/" className="text-4xl font-black tracking-tighter">
              Gr<span className="text-orange-500 uppercase">o</span>cify
            </Link>
            <p className="text-zinc-400 leading-relaxed max-w-sm">
              We're on a mission to bring nature's best and freshest harvest
              directly to your home. Sustainably sourced, ethically delivered.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, idx) => (
                <a key={idx} href={social.path} className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-400 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300">
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-xl font-bold mb-8">Navigation</h5>
            <ul className="space-y-4">
              {["Home", "Products", "About Us", "Process", "Contact Us"].map((item) => (
                <li key={item}>
                  <Link
                    to={item === "Home" ? "/" : item === "Products" ? "/allproducts" : `/${item.toLowerCase().replace(" ", "")}`}
                    className="text-zinc-400 hover:text-orange-500 transition-colors duration-300"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Section */}
          <div>
            <h5 className="text-xl font-bold mb-8">Support</h5>
            <ul className="space-y-4">
              {["Support Center", "Privacy Policy", "Terms of Service", "Return Policy"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-zinc-400 hover:text-orange-500 transition-colors duration-300">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Section */}
          <div>
            <h5 className="text-xl font-bold mb-8">Stay Fresh</h5>
            <p className="text-zinc-400 mb-6">Join 5,000+ subscribers for weekly recipes and offers.</p>
            <div className="flex bg-zinc-900 border border-zinc-800 p-2 rounded-xl focus-within:border-orange-500/50 transition-colors">
              <input
                type="email"
                placeholder="Email Address"
                className="bg-transparent pl-4 flex-1 focus:outline-none text-sm"
              />
              <button className="bg-orange-500 p-3 rounded-lg text-white hover:bg-orange-600 transition-colors">
                <IoIosArrowForward className="text-xl" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-zinc-500 text-sm">
            © 2026 Grocify. Crafted with ❤️ for a healthier world.
          </p>
          <div className="flex gap-8 text-zinc-500 text-sm">
            <a href="#" className="hover:text-zinc-300 transition-colors">Cookies</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

