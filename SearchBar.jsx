
function SearchBar({ searchTerm, setSearchTerm, searchRef }) {

  return (
    <input
      ref={searchRef}
      type="text"
      placeholder="Search users by name..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="w-full border border-gray-300 p-3 rounded-md mb-6 focus:outline-none focus:ring-2 focus:ring-indigo-500"
    />
  );
}

export default SearchBar;
