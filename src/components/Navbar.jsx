import React from "react";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png";
import { navItems } from "../constants";
const Navbar = () => {
  const [mobile, setmobile] = useState(false);
  const toggleNavbar = () => {
    setmobile(!mobile);
  };
  const navLists = navItems.map((item, index) => (
    <li key={index}>
      <a href={item.href}>{item.label}</a>
    </li>
  ));
  return (
    <nav className="sticky top-0 z-50 py-3 backdrop-blur-lg border-b border-neutral-700/80">
      <div className="container px-4 mx-auto relative text-sm">
        <div className="flex justify-between items-center">
          <div className="flex items-center shrink-0">
            <img src={logo} alt="logo" className="h-10 w-10 mr-2" />
            <span className="text-xl tracking-light ">RomarsVirtual</span>
          </div>
          <ul className="hidden lg:flex ml-14 space-x-12">{navLists}</ul>
          <div className="hidden lg:flex justify-center space-x-12 items-center">
            <a href="#" className="py-2 px-3 border rounded-md ">
              Sign In
            </a>
            <a
              href="#"
              className="bg-linear-to-r from-orange-500 to-orange-800 py-2 px-3 rounded-md"
            >
              Create An Account
            </a>
          </div>
          <div className="lg:hidden md:flex flex-col justify-end">
            <button onClick={toggleNavbar}>{mobile ? <X /> : <Menu />}</button>
          </div>
        </div>
        {mobile && (
          <div className="fixed right-0 z-20 bg-neutral-900 w-full p-12 flex flex-col justify-center items-center lg:hidden">
            <ul>
              {navItems.map((item, index) => {
                return (
                  <li key={index} className="py-4">
                    <a href={item.href}>{item.label}</a>
                  </li>
                );
              })}
            </ul>
            <div className="flex space-x-6">
              <a href="#" className="py-2 px-3 border rounded-md">
                Sign In
              </a>
              <a
                href="#"
                className="py-2 px-3 rounded-md bg-linear-to-r from-orange-500 to-orange-800"
              >
                Create An Account
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
