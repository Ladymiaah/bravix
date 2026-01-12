"use client";

import { ChevronDownIcon, MenuIcon, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
  return (
    <header className="bg-[#fefffe] mt-5 rounded-xl shadow-xl  mx-auto">
      <nav className="py-5 px-10 sm:px-20 flex justify-between items-center ">
        {/* logo & title */}
<div className="flex items-center gap-2 ">
    <Image src="/logo.png" alt="logo" width={36} height={36}  />
    <h1 className="text-xl sm:text-2xl font-bold  text-[#3c414d] "> bravix</h1>
</div>

{/* navgation links */}

<ul className="flex gap-6 text-sm  text-[#303231]  ">
  <li className="hidden lg:block">
    <a href="#features" className="hover:underline">Features</a>
    <ChevronDownIcon className="inline-block ml-1 mb-1" size={12} />
  </li>
  <li className="hidden lg:block">
    <a href="#resources" className="hover:underline">Resources</a>
    <ChevronDownIcon className="inline-block ml-1 mb-1" size={12} />
  </li>
  <li className="hidden lg:block">
    <a href="#solution" className="hover:underline">Solution</a>
    <ChevronDownIcon className="inline-block ml-1 mb-1" size={12} />
  </li>
  <li className="hidden lg:block">
    <a href="#pricing" className="hover:underline">Pricing</a>
    <ChevronDownIcon className="inline-block ml-1 mb-1" size={12} />
  </li>

</ul>

{/* cta buttons */}
<div className="flex items-center gap-2 ">
  <a href="#Login" className=" border-2 border-[#f7f7f7] text-[#1b1b1b] rounded-xl  py-2 px-5  hidden sm:block ">
    See Demo
  </a>
  <a href="#SignIn" className="bg-[#111111] text-[#ece7e7]  px-6  py-2  rounded-xl hover:bg-[#302f30] transition">
   LogIn
  </a>
</div>
        {/* mobile menu button  */}
            <button className="sm:hidden text-[#000000]"  onClick={() => setIsOpen(true)}>
                <MenuIcon size={32}/>
            </button>
      </nav>
      {/* mobile menu  */}

              {/* Sidebar Overlay (Mobile) */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 z-40 flex">
          <div className="w-48 bg-[#f7f7f7] shadow-xl p-6 space-y-6 relative">
            {/* Close button */}
            <button
              className="absolute top-4 right-4 text-[#000000]"
              onClick={() => setIsOpen(false)}
            >
              <X size={28} />
            </button>

            {/* Sidebar Links */}
            <ul className="flex flex-col text-lg text-[#3f3a3a] space-y-4 mt-12 ">
  <li><a href="#features" className="hover:underline">Features</a></li>
  <li><a href="#resources" className="hover:underline">Resources</a></li>
   <li><a href="#solution" className="hover:underline">Solution</a></li>
  <li><a href="#pricing" className="hover:underline">Pricing</a></li>
  <li><a href="#Login" className="border-2 border-[#787e87] rounded-full py-1 px-4 text-[#3f3a3a] font-medium">Log In</a></li>
            </ul>
          </div>

          {/* Click outside closes sidebar */}
          <div
            className="flex-1"
            onClick={() => setIsOpen(false)}
          ></div>
        </div>
        )}
    </header>
  );
}