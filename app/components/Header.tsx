'use client';
import React, { useState } from 'react';
import { Search, ShoppingBag, User, Menu, X } from 'lucide-react';
import Link from 'next/link';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks = ["WHAT'S NEW", "BRANDS", "SNEAKERS"];
  const getLinkHref = (link: string) => {
    if (link === "WHAT'S NEW") {
      return "https://www.superkicks.in/collections/new-arrivals";
    }
    if (link === 'BRANDS' || link === 'SNEAKERS') {
      return '/';
    }
    return '#';
  };

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity lg:hidden ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsMenuOpen(false)}
      ></div>

      <header className="bg-brand-black text-brand-white sticky top-0 z-50">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-8 lg:w-1/3">
              <button onClick={() => setIsMenuOpen(true)} className="lg:hidden" aria-label="Open menu">
                <Menu className="h-6 w-6" />
              </button>
              <nav className="hidden lg:flex lg:space-x-8">
                {navLinks.map((link) => (
                  <a 
                    key={link} 
                    href={getLinkHref(link)}
                    target={link === "WHAT'S NEW" ? "_blank" : "_self"}
                    rel={link === "WHAT'S NEW" ? "noopener noreferrer" : ""}
                    className="text-sm font-semibold uppercase tracking-wider hover:text-teal-400 transition-colors"
                  >
                    {link}
                  </a>
                ))}
              </nav>
            </div>
            <div className="lg:w-1/3 text-center">
              <Link href="/" className="text-3xl font-heading font-bold tracking-wider">
                DripDrop
              </Link>
            </div>
            <div className="flex items-center justify-end space-x-4 lg:w-1/3">
              <button className="hidden sm:block hover:text-teal-400 transition-colors" aria-label="Search">
                <Search className="h-5 w-5" />
              </button>
              <Link href="#" className="hover:text-teal-400 transition-colors" aria-label="Account">
                <User className="h-5 w-5" />
              </Link>
              <Link href="#" className="relative hover:text-teal-400 transition-colors" aria-label="Shopping bag">
                <ShoppingBag className="h-5 w-5" />
                <span className="absolute -top-2 -right-2 bg-teal-400 text-brand-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">0</span>
              </Link>
            </div>
          </div>
        </div>
        <div className={`fixed top-0 left-0 h-full w-72 bg-brand-black z-50 transform shadow-2xl ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform ease-in-out duration-300 lg:hidden`}>
          <div className="flex items-center justify-between p-4 border-b border-gray-700">
            <h2 className="font-bold text-lg uppercase tracking-wider">Menu</h2>
            <button onClick={() => setIsMenuOpen(false)} aria-label="Close menu">
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav className="flex flex-col space-y-2 p-4">
            {navLinks.map((link) => (
              <a 
                key={link} 
                href={getLinkHref(link)}
                target={link === "WHAT'S NEW" ? "_blank" : "_self"}
                rel={link === "WHAT'S NEW" ? "noopener noreferrer" : ""}
                className="text-lg font-semibold uppercase tracking-wider p-3 rounded-md hover:bg-gray-800 transition-colors"
                onClick={() => setIsMenuOpen(false)} 
              >
                {link}
              </a>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
};

export default Header;

