function UserTable({ filteredUsers, loading }) {

  return (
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
  );
}

export default UserTable;
