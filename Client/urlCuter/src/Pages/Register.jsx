import React, { useState } from 'react';
import SingUp from '../Components/SingUp';
import Login from '../Components/Login';

const Register = () => {
  const [toggle, setToggle] = useState(false);

  return (
    <>
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
        
        <div className="w-full max-w-lg p-8 bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl shadow-2xl">
          <h1 className="mb-8 text-4xl font-extrabold text-center text-white tracking-wide">
            {toggle ? "Welcome Back" : "Create Account"}
          </h1>

          {/* Toggle Buttons */}
          <div className="flex items-center justify-center w-full p-1 mb-8 bg-white/10 rounded-full">
            <button
              className={`w-1/2 py-2 rounded-full text-sm font-semibold uppercase transition-all duration-300 ${
                !toggle
                  ? "bg-white text-black shadow-md"
                  : "text-gray-300 hover:text-white"
              }`}
              onClick={() => setToggle(false)}
              aria-pressed={!toggle}
            >
              Signup
            </button>

            <button
              className={`w-1/2 py-2 rounded-full text-sm font-semibold uppercase transition-all duration-300 ${
                toggle
                  ? "bg-white text-black shadow-md"
                  : "text-gray-300 hover:text-white"
              }`}
              onClick={() => setToggle(true)}
              aria-pressed={toggle}
            >
              Login
            </button>
          </div>

          {/* Form Content */}
          <div className="w-full text-white">
            {toggle ? (
              <Login setToggle={setToggle} />
            ) : (
              <SingUp setToggle={setToggle} />
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
