
const Topbar = ({ theme }) => {
  return (
    <header className={`px-4 py-3 flex justify-between items-center ${theme.topbar} text-white shadow`}>
      <h1 className="text-xl font-semibold">Admin Dashboard</h1>
      <div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Search..."
          className="px-3 py-1 border rounded-md text-sm bg-gray-700 text-white border-gray-600 focus:ring-yellow-400"
        />
        <button className="text-xl">🔔</button>
      </div>
    </header>
  );
};

export default Topbar;