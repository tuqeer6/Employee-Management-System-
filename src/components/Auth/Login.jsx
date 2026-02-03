import React, { useState } from "react";

const Login = ({handleLogin}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const submitHandler = (e) => {
    e.preventDefault();
   handleLogin(email,password)
    setEmail("");
    setPassword("");
  };

  return (
    <div className="flex h-screen w-screen items-center justify-center ">
      <div className="border-2 border-emerald-600 p-20 rounded-xl">
        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
          className="flex flex-col items-center justify-center"
        >
          <input
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            value={email}
            required
            className="border-2 border-emerald-600 rounded-full py-3 px-5 text-black outline-none bg-transparent placeholder:text-gray-500 "
            type="email"
            placeholder="Enter Your Email"
          />
          <input
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            value={password}
            required
            className="border-2 border-emerald-600 rounded-full py-3 px-5 text-black outline-none bg-transparent mt-5 placeholder:text-gray-500 "
            type="password"
            placeholder="Enter Password"
          />
          <button className=" border-none text-white bg-emerald-600 rounded-full py-3 px-5  outline-none mt-5  placeholder:text-white  ">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
