function ButtonGroup({
  showAllUsers,
  showFirstFive,
  clearUsers,
  refreshUsers
}) {

  return (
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
  );
}

export default ButtonGroup;