import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const Login = ({ setToggle }) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("https://url-cuter.onrender.com/login", { username, email, password })
      .then((user) => {
        localStorage.setItem("token", user.data.token);
        console.log(user);
        navigate('/Control');
      })
      .catch((error) => {
        console.log(error);
        setToggle(true);
      });

    setUsername("");
    setEmail("");
    setPassword("");
  };

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get("https://url-cuter.onrender.com/", {
      headers: {
        Authorization: token,
      }
    })
    .then(() => {
      navigate('/Control');
    })
    .catch((error) => {
      console.log(error);
      setToggle(true);
    });
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <div className="w-full max-w-md p-8 space-y-6 bg-white/10 backdrop-blur-md rounded-2xl shadow-xl border border-white/10">
        <h2 className="text-3xl font-bold text-center text-white">Welcome Back</h2>
        <p className="text-sm text-center text-gray-300">Login to continue</p>

        <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
          <input
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            type="text"
            name="username"
            placeholder="Username"
            className="px-4 py-3 bg-white/20 text-white placeholder-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            name="email"
            placeholder="Email"
            className="px-4 py-3 bg-white/20 text-white placeholder-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            name="password"
            placeholder="Password"
            className="px-4 py-3 bg-white/20 text-white placeholder-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            className="w-full py-3 font-semibold text-black bg-white rounded-xl hover:bg-gray-300 transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
