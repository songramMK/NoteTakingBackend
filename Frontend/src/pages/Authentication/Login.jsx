import React from 'react'
import { useState } from 'react';
import { Link } from 'react-router';
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";


const Login = () => {

    const handleSubmit = (e)=>{
        e.preventDefault() ; 

    }
    const [password , setPassword] = useState(false) ; 
    const [AgainPassword , setAgainPassword] = useState(false) ; 
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center">
      <img
        src="/pngegg.png"
        alt="background"
        className="absolute inset-0 w-full h-full sm:object-contain -z-10"
      />
      <p className="mt-15 text-center text-black text-4xl text-wrap sm:text-7xl font-bold font-serif">
        Login
      </p>
      <p className="mt-5 text-center text-black text-2xl sm:text-4xl text-wrap  font-bold font-serif">
        Your Note Account
      </p>
      <form
        className="flex relative flex-col  mt-10  sm:items-start w-[80%] max-w-md"
        onSubmit={handleSubmit}
      >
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
          className="absolute bottom-88 right-5 text-black"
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
          className="absolute bottom-58 right-5 text-black"
        >
          {AgainPassword ? <FaEyeSlash /> : <FaEye />}
        </p>

        <br />

        <Link to={"/forgetPassword"} className="text-black word wrap underline">
          Forget Password
        </Link>

        <button className="btn rounded-2xl hover:bg-amber-100 hover:text-black mt-10 mb-10   sm:w-full ">
          LOGIN
        </button>
        <p className="text-xs  text-black font-bold mb-10 text-wrap">
          Dont Have An Account?....{" "}
          <Link className="text-white-300 font-bold underline" to={"/signup"}>
            SignUp
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login