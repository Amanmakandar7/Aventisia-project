import React from 'react'
import { FiBell } from "react-icons/fi";

function Header() {
  return (
    <div>
      <div className="w-full  h-13 bg-gradient-to-r from-[#1E1B4B] via-[#37347c] to-[#1E1B4B] flex items-center justify-between px-6">
      
      {/* Left Section */}
      <div className="flex items-center gap-4 text-white">
        <h1 className="font-semibold text-lg">Workspace</h1>
        <button className="bg-[#2E2A6B] px-3 py-1 rounded-md text-sm">
          Workspace 1
        </button>
      </div>

      {/* Center Section (Search) */}
      <div className="flex-1 flex justify-center">
        <input
          type="text"
          placeholder="Search..."
          className="w-1/3 h-7 px-4 py-2 rounded-xl 
             bg-white/10 backdrop-blur-md 
             border border-white/20 
             text-white placeholder:text-gray-300 
             outline-none"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4 text-white">
        <FiBell size={20} />
        <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
          GK
        </div>
      </div>

    </div>

    </div>
  )
}

export default Header
