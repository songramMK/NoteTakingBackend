import React, { useState } from 'react'
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
const ForgetPassword = () => {
      const [password , setPassword] = useState(false) ; 
      const [AgainPassword , setAgainPassword] = useState(false) ; 
      const handleSubmit = (e)=>{
        e.preventDefault();
      }
  return (
    <div className="min-h-screen relative flex flex-col items-center w-full ">
      <img
        // src="/forgetPassImg.png"
        src="/image.png"
        className=" w-full h-full absolute sm:object-contain inset-0 -z-10 "
        alt="forgetPass"
      />
      <p className="text-amber-100 font-serif font-bold text-2xl sm:text-5xl mt-20 word-wrap p-3">
        Update Password
      </p>
      <form
        className="flex relative flex-col   sm:items-start w-[80%] max-w-md"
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
          className="absolute bottom-68 right-5 text-black"
        >
          {password ? <FaEyeSlash /> : <FaEye />}
        </p>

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
          className="absolute bottom-40 right-5 text-black"
        >
          {AgainPassword ? <FaEyeSlash /> : <FaEye />}
        </p>

        <br />

        <button className="btn rounded-2xl hover:bg-amber-100 hover:text-black mb-10   sm:w-full ">
          Update Password
        </button>
      </form>
    </div>
  );
}

export default ForgetPassword