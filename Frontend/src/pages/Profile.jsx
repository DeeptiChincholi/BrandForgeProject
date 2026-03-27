import { useEffect, useState } from "react";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [currentPassword, setCurrentPassword] = useState("");
const [newPassword, setNewPassword] = useState("");
const handlePasswordUpdate = async () => {
  const token = localStorage.getItem("token");

  try {
    const res = await fetch("https://brandforgebackend.onrender.com/api/user/update-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        currentPassword,
        newPassword
      })
    });

    const data = await res.json();

    if (data.success) {
      alert("✅ Password updated successfully");
      setCurrentPassword("");
      setNewPassword("");
    } else {
      alert(data.message);
    }

  } catch (err) {
    console.error(err);
    alert("Something went wrong");
  }
};

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");

      try {
        const res = await fetch("https://brandforgebackend.onrender.com/api/profile", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = await res.json();

        if (data.success) {
          setUser(data.user);
        } else {
          alert("Failed to load profile");
        }

      } catch (err) {
        console.error(err);
      }
    };

    fetchProfile();
  }, []);

  if (!user) return <div className="p-10">Loading...</div>;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">

        <h1 className="text-2xl font-bold mb-4 text-center text-orange-600">
          My Profile
        </h1>

        <div className="space-y-3">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>

          <hr />
        </div>
                <hr className="my-4" />

<h2 className="text-lg font-semibold text-orange-500">
  Update Password
</h2>

<div className="space-y-3 mt-3">
  <input
    type="password"
    placeholder="Current Password"
    className="w-full border p-2 rounded"
    value={currentPassword}
    onChange={(e) => setCurrentPassword(e.target.value)}
  />

  <input
    type="password"
    placeholder="New Password"
    className="w-full border p-2 rounded"
    value={newPassword}
    onChange={(e) => setNewPassword(e.target.value)}
  />

  <button
    onClick={handlePasswordUpdate}
    className="w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600"
  >
    Update Password
  </button>
</div>
      </div>
    </div>
  );
}