import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate(); // ✅ navigation hook

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Store user in localStorage
    const user = { name: "Arshiya", email }; // dummy name for frontend-only
    localStorage.setItem("user", JSON.stringify(user));

    // ✅ Redirect to dashboard
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-md w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
        
        <label className="block mb-2 font-medium">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 mb-4 border rounded"
          placeholder="Enter your email"
          required
        />

        <label className="block mb-2 font-medium">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 mb-6 border rounded"
          placeholder="Enter your password"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded hover:\bg-blue-600 transition-colours duration-300"
        >
          Login
        </button>

        {/* Register Link */}
        <p className="text-sm text-gray-600 mt-4 text-center">
          Don’t have an account?
          <a href="/register" className="text-blue-500 underline ml-1">
            Register
          </a>
        </p>

      </form>
    </div>
  );
}

export default Login;