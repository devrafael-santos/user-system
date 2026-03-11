import axios from "axios";
import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";

function AdminDashboard() {
  const { auth } = useAuth();

  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState();

  useEffect(() => {
    const fetchUsers = async () => {
      if (!auth?.accessToken) return;

      try {
        const response = await axios.get(`/api/users?page=${page}&limit=2`, {
          headers: {
            Authorization: `Barear ${auth.accessToken}`,
          },
          withCredentials: true,
        });

        setUsers(response.data.users);
        setTotalPages(response.data.totalPages);
      } catch (error) {
        console.error(error);
        setError("Failed to fetch users.");
      }
    };
    fetchUsers();
  }, [page, auth]);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/users/${id}`, {
        headers: {
          Authorization: `Barear ${auth.accessToken}`,
        },
        withCredentials: true,
      });

      const response = await axios.get(`/api/users?page=${page}&limit=2`, {
          headers: {
            Authorization: `Barear ${auth.accessToken}`,
          },
          withCredentials: true,
        });

      if(response.data.length === 0 && page > 1) {
        setPage(page - 1);
      } else {
        setUsers(response.data.users);
        setTotalPages(response.data.totalPages);
      }
    } catch (error) {
      console.error(error);
      setError("Failed to delete user.");
    }
  };

  return (
    <div className="container my-auto mt-10 p-6">
      <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <h3 className="text-xl font-semibold mb-4">User Management</h3>
      <table className="my-10">
        <thead>
          <tr>
            <th className="p-3">Username</th>
            <th className="p-3">Email</th>
            <th className="p-3">Role</th>
          </tr>
        </thead>
        <tbody>
          {users?.map((user) => (
            <tr key={user._id}>
              <td className="p-3">{user.username}</td>
              <td className="p-3">{user.email}</td>
              <td className="p-3">{user.role}</td>
              <td className="p-3">
                {user.role !== "admin" && (
                  <button
                    onClick={() => {
                      handleDelete(user._id);
                    }}
                    className="ml-4 bg-red-600 text-white p-1 rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            onClick={() => setPage(index + 1)}
            className={`px-3 py-1 cursor-pointer rounded ${page === index + 1 ? "bg-blue-600 text-white" : "bg-gray-200"}`}
            key={index}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;
