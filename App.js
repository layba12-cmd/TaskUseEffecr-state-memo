import { useState, useEffect, useMemo, useRef } from "react";

function App() {

  // States
  const [users, setUsers] = useState([]);
  const [displayLimit, setDisplayLimit] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // useRef
  const searchRef = useRef(null);
  const refreshCount = useRef(0);

  // Fetch Users from API
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      if (!response.ok) {
        throw new Error("Unable to fetch users");
      }

      const result = await response.json();

      setUsers(result);

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Focus search input when component loads
  useEffect(() => {
    searchRef.current.focus();
    fetchUsers();
  }, []);

  // Search and filter users
  const filteredUsers = useMemo(() => {
    return users
      .filter((user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .slice(0, displayLimit);

  }, [users, searchTerm, displayLimit]);

  // Show all users
  const showAllUsers = () => {
    setDisplayLimit(10);
  };

  // Show first 5 users
  const showFirstFive = () => {
    setDisplayLimit(5);
  };

  // Clear table
  const clearUsers = () => {
    setDisplayLimit(0);
  };

  // Refresh users
  const refreshUsers = () => {
    refreshCount.current += 1;

    console.log("Refresh clicked:", refreshCount.current);

    setSearchTerm("");
    setDisplayLimit(10);
    searchRef.current.focus();

    fetchUsers();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* Heading */}
      <h1 className="text-3xl font-bold text-center text-indigo-600 mb-8">
        User Management Dashboard
      </h1>

      {/* Main Container */}
      <div className="max-w-6xl mx-auto bg-white p-6 rounded-xl shadow-lg">

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-6">

          <button
            onClick={showAllUsers}
            className="bg-indigo-600 text-white px-5 py-2 rounded-md hover:bg-indigo-700"
          >
            Show All Users
          </button>

          <button
            onClick={showFirstFive}
            className="bg-emerald-600 text-white px-5 py-2 rounded-md hover:bg-emerald-700"
          >
            Show First 5
          </button>

          <button
            onClick={clearUsers}
            className="bg-rose-600 text-white px-5 py-2 rounded-md hover:bg-rose-700"
          >
            Clear Table
          </button>

          <button
            onClick={refreshUsers}
            className="bg-gray-700 text-white px-5 py-2 rounded-md hover:bg-gray-800"
          >
            Refresh Users
          </button>

        </div>

        {/* Search Field */}
        <input
          ref={searchRef}
          type="text"
          placeholder="Search users by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full border border-gray-300 p-3 rounded-md mb-6 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        {/* Loading Message */}
        {loading && (
          <p className="text-center text-indigo-600 mb-4">
            Loading users...
          </p>
        )}

        {/* Error Message */}
        {error && (
          <p className="text-center text-red-600 mb-4">
            {error}
          </p>
        )}

        {/* Users Table */}
        <div className="overflow-x-auto">

          <table className="w-full border-collapse text-left">

            <thead>
              <tr className="bg-indigo-600 text-white">
                <th className="p-3 border">ID</th>
                <th className="p-3 border">Name</th>
                <th className="p-3 border">Email</th>
                <th className="p-3 border">Company</th>
              </tr>
            </thead>

            <tbody>

              {filteredUsers.length > 0 ? (

                filteredUsers.map((user) => (

                  <tr key={user.id} className="hover:bg-indigo-50">

                    <td className="p-3 border text-center">
                      {user.id}
                    </td>

                    <td className="p-3 border">
                      {user.name}
                    </td>

                    <td className="p-3 border">
                      {user.email}
                    </td>

                    <td className="p-3 border">
                      {user.company.name}
                    </td>

                  </tr>

                ))

              ) : (

                !loading && (
                  <tr>
                    <td className="p-3 border text-center" colSpan="4">
                      No users found
                    </td>
                  </tr>
                )

              )}

            </tbody>

          </table>

        </div>

        {/* Total Users */}
        <p className="text-gray-600 text-sm mt-4">
          Displaying {filteredUsers.length} users
        </p>

      </div>

    </div>
  );
}

export default App;
