import React from "react";
import { Home, User, Settings, Bell, LogOut, BarChart3 } from "lucide-react";

const SidebarLeft = () => {
  return (
    <div className="fixed left-0 top-0 h-full w-60 bg-gray-800 text-white flex flex-col justify-between shadow-lg">
      {/* Top Section */}
      <div>
        <h2 className="text-center text-2xl font-bold py-4 border-b border-gray-700">
          Dashboard
        </h2>
        <ul className="mt-4 flex flex-col space-y-3 px-4">
          <li className="flex items-center space-x-2 p-2 hover:bg-gray-700 rounded-md cursor-pointer">
            <Home size={18} />
            <span>Home</span>
          </li>
          <li className="flex items-center space-x-2 p-2 hover:bg-gray-700 rounded-md cursor-pointer">
            <User size={18} />
            <span>Profile</span>
          </li>
          <li className="flex items-center space-x-2 p-2 hover:bg-gray-700 rounded-md cursor-pointer">
            <Bell size={18} />
            <span>Notifications</span>
          </li>
          <li className="flex items-center space-x-2 p-2 hover:bg-gray-700 rounded-md cursor-pointer">
            <BarChart3 size={18} />
            <span>Analytics</span>
          </li>
          <li className="flex items-center space-x-2 p-2 hover:bg-gray-700 rounded-md cursor-pointer">
            <Settings size={18} />
            <span>Settings</span>
          </li>
        </ul>
      </div>

      {/* Bottom Section */}
      <div className="p-4 border-t border-gray-700">
        <button className="flex items-center space-x-2 p-2 hover:bg-red-600 rounded-md w-full justify-center">
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default SidebarLeft;
