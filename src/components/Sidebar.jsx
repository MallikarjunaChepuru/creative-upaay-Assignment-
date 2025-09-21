import React from "react";
import {
  LayoutGrid,
  MessageSquareText,
  ClipboardList,
  Users,
  Settings,
} from "lucide-react";

const Sidebar = () => {
  return (
    <aside className="fixed top-9 left-0 h-[calc(100vh-64px)] w-64 bg-white border-r p-4">
      <h2 className="text-lg font-bold mb-4 text-violet-700">Project M</h2>

      <ul className="space-y-4">
        <li className="flex items-center space-x-2 text-gray-600 hover:text-violet-500 cursor-pointer">
          <span className="text-violet-500">
            <LayoutGrid />
          </span>
          <span>Home</span>
        </li>

        <li className="flex items-center space-x-2 text-gray-600 hover:text-violet-500 cursor-pointer">
          <span className="text-violet-500">
            <MessageSquareText />
          </span>
          <span>Messages</span>
        </li>

        <li className="flex items-center space-x-2 text-gray-600 hover:text-violet-500 cursor-pointer">
          <span className="text-violet-500">
            <ClipboardList />
          </span>
          <span>Tasks</span>
        </li>

        <li className="flex items-center space-x-2 text-gray-600 hover:text-violet-500 cursor-pointer">
          <span className="text-violet-500">
            <Users />
          </span>
          <span>Members</span>
        </li>

        <li className="flex items-center space-x-2 text-gray-600 hover:text-violet-500 cursor-pointer">
          <span className="text-violet-500">
            <Settings />
          </span>
          <span>Settings</span>
        </li>
      </ul>

      <hr className="my-6 border-t" />

      <h3 className="text-sm font-semibold text-gray-500 mb-4">My Projects</h3>
      <ul className="space-y-4">
        <li className="flex items-center space-x-2 hover:bg-violet-100 p-2 rounded-md">
          <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
          <span className="text-gray-700">Mobile App</span>
        </li>

        <li className="flex items-center space-x-2 hover:bg-violet-100 p-2 rounded-md">
          <span className="w-3 h-3 bg-orange-500 rounded-full"></span>
          <span className="text-gray-700">Website Redesign</span>
        </li>

        <li className="flex items-center space-x-2 hover:bg-violet-100 p-2 rounded-md">
          <span className="w-3 h-3 bg-violet-500 rounded-full"></span>
          <span className="text-gray-700">Design System</span>
        </li>

        <li className="flex items-center space-x-2 hover:bg-violet-100 p-2 rounded-md">
          <span className="w-3 h-3 bg-blue-300 rounded-full"></span>
          <span className="text-gray-700">Wireframes</span>
        </li>
      </ul>

      <div className="mt-6 bg-violet-100 p-10 rounded-lg">
        <h3 className="text-sm font-semibold text-violet-700">Thoughts Time</h3>
        <p className="text-xs text-violet-600 mt-2">
          Write down your thoughts or feedback for the team.
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
