import { useState, useEffect, useMemo, useRef } from "react";

import ButtonGroup from "./ButtonGroup";
import SearchBar from "./SearchBar";
import UserTable from "./UserTable";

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

  // useEffect
  useEffect(() => {
    searchRef.current.focus();
    fetchUsers();
  }, []);

  // useMemo
  const filteredUsers = useMemo(() => {
    return users
      .filter((user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .slice(0, displayLimit);

  }, [users, searchTerm, displayLimit]);

  // Button Functions
  const showAllUsers = () => {
    setDisplayLimit(10);
  };

  const showFirstFive = () => {
    setDisplayLimit(5);
  };

  const clearUsers = () => {
    setDisplayLimit(0);
  };

  // Refresh Users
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

        {/* ButtonGroup Component */}
        <ButtonGroup
          showAllUsers={showAllUsers}
          showFirstFive={showFirstFive}
          clearUsers={clearUsers}
          refreshUsers={refreshUsers}
        />

        {/* SearchBar Component */}
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          searchRef={searchRef}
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

        {/* UserTable Component */}
        <UserTable
          filteredUsers={filteredUsers}
          loading={loading}
        />

        {/* Total Users */}
        <p className="text-gray-600 text-sm mt-4">
          Displaying {filteredUsers.length} users
        </p>

      </div>

    </div>
  );
}

export default App;