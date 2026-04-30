import React, { useState } from 'react'
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { Link } from 'react-router';
const Updated = () => {
        const handleSubmit = (e)=>{
            e.preventDefault() ; 
    
        }

        const [ProfileImage , setProfileImage] = useState(false); 


  return (
    <div className="min-h-screen w-full flex flex-col items-center relative">
      <img
        src="/updated.png"
        alt=""
        className="w-full absolute h-full sm:object-contain inset-0 -z-10"
      />
      <p className="mt-5 text-center text-black text-2xl sm:text-4xl text-wrap  font-bold font-serif">
        Update Your Account
      </p>
      <form
        className="flex relative flex-col  mt-5  sm:items-start w-[25%] max-w-md"
        onSubmit={handleSubmit}
      >
        <label
          className="font-serif text-black font-bold text-center"
          htmlFor="userName"
        >
          Profile Image
        </label>

        <div
          style={{ width: "70px", height: "70px" }}
          className="outline-none  border-2 text-black border-black rounded p-2 "
          type="file"
          accept="image/*"
          name="image"
        >
          {ProfileImage ? (
            <img src="ProfileImage.png" alt="" />
          ) : (
            <img src="ProfileImage.png" alt="" />
          )}
        </div>

        <label className="font-serif text-black font-bold" htmlFor="userName">
          UserName
        </label>

        <input
          className="outline-none w-full border-2 text-black  border-black rounded p-2"
          type="text"
          name="userName"
          placeholder="Enter Your Name"
        />

        <br />

        <label className="font-serif text-black font-bold" htmlFor="email">
          Email
        </label>

        <input
          className="outline-none w-full border-2 text-black  border-black rounded p-2"
          type="email"
          name="email"
          placeholder="Enter Your email"
        />

        <br />

        <Link to={"/forgetPassword"} className="text-black font-bold word wrap underline">
          Update Password
        </Link>

        <button className="btn rounded-2xl hover:bg-[#C57F2E] hover:text-black mt-5 mb-10   sm:w-full ">
          Update Account
        </button>
      </form>
    </div>
  );
}

export default Updated