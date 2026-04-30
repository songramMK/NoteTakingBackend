import React from 'react'
import { useState } from 'react';
import { Link } from 'react-router';
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";


const SignUp = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
  };
  const [password, setPassword] = useState(false);
  const [AgainPassword, setAgainPassword] = useState(false);
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center">
      <img
        src="/bgNotesPng.png"
        alt="background"
        className="absolute inset-0 w-full h-full sm:object-contain -z-10"
      />
      <p className="mt-40 text-[#35390B] text-center text-4xl text-wrap sm:text-7xl font-bold font-serif">
        SignUp
      </p>
      <p className="mt-5 text-center text-black text-2xl sm:text-4xl text-wrap  font-bold font-serif">
        Create New Account
      </p>
      <form
        className="flex relative flex-col  mt-10  sm:items-start w-[80%] max-w-md"
        onSubmit={handleSubmit}
      >
        <label
          className="font-serif text-wrap font-bold text-black"
          htmlFor="userName"
        >
          UserName
        </label>
        <input
          className="outline-none w-full  border text-black  border-black rounded p-2"
          type="text"
          name="userName"
          placeholder="Enter Your Name"
        />

        <br />
        <br />

        <label className="font-serif text-black font-bold" htmlFor="email">
          Email
        </label>

        <input
          className="outline-none w-full border text-black  border-black rounded p-2"
          type="email"
          name="email"
          placeholder="Enter Your email"
        />

        <br />
        <br />

        <label className="font-serif text-black font-bold" htmlFor="password">
          Password
        </label>

        <input
          className="outline-none  w-full border text-black  border-black rounded p-2"
          type={password ? "password" : "text"}
          name="password"
          placeholder="Enter Password"
        />
        <p
          onClick={() => {
            setPassword(!password);
          }}
          className="absolute bottom-101 right-5 text-black"
        >
          {password ? <FaEyeSlash /> : <FaEye />}
        </p>

        <br />
        <br />

        <label
          className="font-serif text-black text-wrap font-bold"
          htmlFor="Confirmpassword"
        >
          Confirm Password
        </label>

        <input
          type={AgainPassword ? "password" : "text"}
          className="outline-none  w-full border text-black  border-black rounded p-2"
          name="Confirmpassword"
          placeholder="Enter Confirm Password"
        />
        <p
          onClick={() => {
            setAgainPassword(!AgainPassword);
          }}
          className="absolute bottom-73 right-5 text-black"
        >
          {AgainPassword ? <FaEyeSlash /> : <FaEye />}
        </p>

        <br />

        <button className="btn rounded-2xl hover:bg-amber-100 hover:text-black mt-10 mb-10   sm:w-full ">
          SignUp
        </button>
        <p className="text-xs  text-black font-bold mb-30 text-wrap">
          Already Have An Account?....{" "}
          <Link className="text-white-300 font-bold underline" to={"/login"}>
            SignIn
          </Link>
        </p>
      </form>
    </div>
  );
};

export default SignUp