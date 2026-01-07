"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  HiOutlineHome,
  HiOutlineUser,
  HiOutlineBriefcase,
  HiOutlinePhotograph,
  HiOutlineMail,
  HiX,
  HiMenuAlt3,
} from "react-icons/hi";
import { BiCodeAlt } from "react-icons/bi";

const navLinks = [
  { name: "Home", href: "#home", icon: HiOutlineHome },
  { name: "About", href: "#about", icon: HiOutlineUser },
  { name: "Skills", href: "#skills", icon: BiCodeAlt },
  { name: "Services", href: "#services", icon: HiOutlineBriefcase },
  { name: "Portfolio", href: "#portfolio", icon: HiOutlinePhotograph },
  { name: "Contact", href: "#contact", icon: HiOutlineMail },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Update active section based on scroll position
      const sections = navLinks.map((link) => link.href.substring(1));
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  return (
    <>
      {/* Header */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-white/95 backdrop-blur-sm shadow-md" : "bg-transparent"
        }`}
      >
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="#home"
            className="text-xl font-semibold text-title hover:text-primary transition-colors"
          >
            A <span className="hidden sm:inline">J</span>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    activeSection === link.href.substring(1)
                      ? "text-primary"
                      : "text-text"
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl text-title hover:text-primary transition-colors p-2"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open menu"
          >
            <HiMenuAlt3 />
          </button>
        </nav>
      </header>

      {/* Mobile Navigation - Only render when open */}
      {isMenuOpen && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/50 z-[100] md:hidden"
            onClick={() => setIsMenuOpen(false)}
          />

          {/* Navigation Panel */}
          <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl p-8 z-[101] md:hidden shadow-2xl animate-slide-up">
            {/* Close button */}
            <button
              className="absolute top-4 right-4 text-2xl text-gray-400 hover:text-gray-600 transition-colors"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close menu"
            >
              <HiX />
            </button>

            <ul className="grid grid-cols-3 gap-6 pt-4">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = activeSection === link.href.substring(1);
                return (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      onClick={handleNavClick}
                      className={`flex flex-col items-center gap-2 text-xs font-medium transition-colors hover:text-primary ${
                        isActive ? "text-primary" : "text-text"
                      }`}
                    >
                      <span
                        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                          isActive
                            ? "bg-primary text-white"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        <Icon className="text-xl" />
                      </span>
                      {link.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </>
      )}
    </>
  );
}
