import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import axios from "axios";

function UserDashboard() {
  const { auth } = useAuth();

  const [profile, setProfile] = useState();
  const [error, setError] = useState();

  useEffect(() => {
    const fetchProfile = async () => {
      if (!auth?.accessToken) return;

      try {
        const response = await axios.get("/api/users/me", {
          headers: {
            Authorization: `Barear ${auth?.accessToken}`,
          },
          withCredentials: true,
        });

        setProfile(response.data);
      } catch (error) {
        console.error(error);
        setError("Failed to fetch user profile.");
      }
    };
    fetchProfile();
  }, [auth]);

  return (
    <div className="container my-auto mt-10 p-6">
      <h2 className="text-2xl font-bold mb-4">User Dashboard</h2>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      {profile ? (
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-xl font-semibold">Profile Information</h3>
          <p>
            <strong>Username: </strong>
            {profile.username}
          </p>
          <p>
            <strong>Email: </strong>
            {profile.email}
          </p>
          <p>
            <strong>Role: </strong>
            {profile.role}
          </p>
        </div>
      ) : 
      <p className="text-gray-500">Loading profile...</p>}
    </div>
  );
}

export default UserDashboard;
