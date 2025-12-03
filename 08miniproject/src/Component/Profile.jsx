import React, { useContext } from "react";
import { motion } from "framer-motion";
import UserContext from "../Context/UserContext";

function Profile() {
  const { user } = useContext(UserContext);

  if (!user)
    return (
      <motion.div
        className="max-w-md mx-auto mt-6 p-4 bg-yellow-100 text-yellow-700 rounded-lg shadow-md text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        Please login to continue 🚀
      </motion.div>
    );

  return (
    <motion.div
      className="max-w-md mx-auto mt-6 p-6 bg-green-100 text-green-800 rounded-2xl shadow-md text-center"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <h2 className="text-xl font-semibold">Welcome back,</h2>
      <p className="mt-2 text-lg font-bold">{user.username} 🎉</p>
    </motion.div>
  );
}

export default Profile;
