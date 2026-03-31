import React, { useEffect, useState } from "react";
import { GoHeartFill } from "react-icons/go";
import { HiShoppingBag } from "react-icons/hi2";
import { IoSearch } from "react-icons/io5";
import { TbMenu2, TbMenu3 } from "react-icons/tb";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useSearch } from "../../context/SearchContext";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { searchQuery, setSearchQuery } = useSearch();

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/allproducts" },
    { name: "About Us", path: "/about" },
    { name: "Process", path: "/process" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ?
      "bg-white/80 backdrop-blur-md py-4 shadow-sm border-b border-zinc-100" : "bg-transparent py-6"}`}>

      <nav className="max-w-[1400px] mx-auto flex justify-between items-center px-6 lg:px-10">
        {/* Logo */}
        <Link to="/" className="text-3xl font-black tracking-tighter text-zinc-900">
          Gr<span className="text-orange-500 uppercase">o</span>cify
        </Link>

        {/* Desktop menu */}
        <ul className="md:flex items-center gap-x-8 hidden">
          {navLinks.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `font-semibold tracking-wide transition-colors duration-300 relative py-2 
                  ${isActive ? "text-orange-500 after:w-full" : "text-zinc-600 hover:text-orange-500 after:w-0"}
                  after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-orange-500 after:transition-all after:duration-300`
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Nav actions */}
        <div className="flex items-center gap-4">
          {/* Search bar simplified */}
          <div className="hidden lg:flex items-center bg-zinc-100 rounded-full px-4 py-2 border border-transparent focus-within:border-orange-500/30 transition-all">
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-sm focus:outline-none w-40"
            />
            <IoSearch className="text-zinc-400 text-lg" />
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2.5 rounded-full hover:bg-zinc-100 text-zinc-700 transition-colors relative">
              <GoHeartFill className="text-xl" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button className="p-2.5 rounded-full hover:bg-zinc-100 text-zinc-700 transition-colors relative">
              <HiShoppingBag className="text-xl" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-orange-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
              {cartCount === 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-zinc-300 text-white text-[10px] font-bold rounded-full flex items-center justify-center">0</span>
              )}
            </button>
            <button
              className="text-zinc-900 text-3xl md:hidden p-1"
              onClick={toggleMenu}
            >
              {showMenu ? <TbMenu3 /> : <TbMenu2 />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`fixed inset-0 top-[70px] bg-white z-40 md:hidden transition-all duration-500 ease-in-out ${showMenu ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none"}`}>
          <div className="p-6">
            <div className="flex items-center bg-zinc-100 rounded-full px-4 py-3 border border-transparent focus-within:border-orange-500/30 transition-all">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-lg focus:outline-none w-full"
              />
              <IoSearch className="text-zinc-400 text-xl" />
            </div>
          </div>
          <ul className="flex flex-col gap-y-8 px-10 pb-10">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  onClick={() => setShowMenu(false)}
                  className={({ isActive }) =>
                    `text-3xl font-bold transition-colors ${isActive ? "text-orange-500" : "text-zinc-900"}`
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

