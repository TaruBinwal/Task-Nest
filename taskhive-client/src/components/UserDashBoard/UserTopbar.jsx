import { Bell, Search } from "lucide-react"; // lucide-react for icons

const UserTopbar = () => {
  return (
    <header className="flex items-center justify-between px-6 py-3 bg-white border-b border-gray-200">
      {/* Search bar */}
      <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2 w-full max-w-md">
        <Search className="w-5 h-5 text-gray-500" />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent outline-none px-2 w-full text-gray-700"
        />
      </div>

      {/* Right side actions */}
      <div className="flex items-center gap-6">
        {/* Notifications */}
        <button className="relative text-gray-600 hover:text-gray-800">
          <Bell className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1">
            3
          </span>
        </button>

        {/* User avatar */}
        <div className="flex items-center gap-2 cursor-pointer">
          <img
            src="https://ui-avatars.com/api/?name=John+Doe&background=0D8ABC&color=fff"
            alt="User Avatar"
            className="w-8 h-8 rounded-full"
          />
          <span className="text-gray-700 font-medium">John Doe</span>
        </div>
      </div>
    </header>
  );
};

export default UserTopbar;
