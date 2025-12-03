import React, { useState, useContext } from "react";
import { motion } from "framer-motion";
import UserContext from "../Context/UserContext";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const { setUser } = useContext(UserContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !password) return;
    setUser({ username, password });
    setUsername("");
    setPassword("");
  };

  return (
    <motion.div
      className="max-w-md mx-auto mt-8 p-6 bg-white rounded-2xl shadow-lg border border-gray-200"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <h2 className="text-2xl font-semibold text-gray-800 text-center mb-4  ">
        Login
      </h2>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <input
          type="text"
          className="px-4 py-2 border rounded-lg border-gray-800 text-black focus:outline-none focus:ring-2 focus:ring-blue-400 "
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
        />
        <input
          type="password"
          className="px-4 py-2 border rounded-lg 
          border-gray-800 text-black focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition duration-200"
        >
          Submit
        </button>
      </form>
    </motion.div>
  );
}

export default Login;
