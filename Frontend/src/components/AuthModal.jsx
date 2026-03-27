import { useState } from "react";

export default function AuthModal({ isOpen, onClose, onSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = isLogin
      ? "https://brandforgebackend.onrender.com/api/auth/login"
      : "https://brandforgebackend.onrender.com/api/auth/register";

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      console.log("Sending data:", formData);
      console.log("Response:", data);

      if (isLogin) {
        if (data.token) {
          localStorage.setItem("token", data.token);
          alert("Login successful");
          window.location.reload(); // to show logout button immediately
          if (onSuccess) onSuccess(); // for QR page
          else onClose(); // fallback (feedback page)
        } else {
          alert(data.message || "Login failed");
        }
      } else {
        alert("Registered successfully, now login");
        setIsLogin(true);
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-white border-2 border-orange-500 p-6 rounded-xl w-[350px]">
        <h2 className="text-orange-500 text-xl font-bold mb-4">
          {isLogin ? "Login" : "Register"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              className="w-full border p-2"
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          )}

          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            className="w-full border p-2"
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            className="w-full border p-2"
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
          />

          <button
            type="submit"
            className="w-full bg-orange-500 text-white py-2 rounded"
          >
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

        <p
          className="mt-4 text-sm cursor-pointer text-orange-500"
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin
            ? "Don't have an account? Register"
            : "Already have an account? Login"}
        </p>

        <button
          onClick={onClose}
          className="mt-4 text-orange-500 font-bold text-sm"
        >
          Close
        </button>
      </div>
    </div>
  );
}