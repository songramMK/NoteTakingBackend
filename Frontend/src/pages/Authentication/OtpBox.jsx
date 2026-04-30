import React, { useRef, useState } from 'react'

const OtpBox = React.memo(() => {
       const otpNumber = 6 ; 
        const [inputArray, setInputArray] = useState(new Array(otpNumber).fill("")) ; 
        const InputRef = useRef([]) ; 

        console.log('ReactRender')
        
        const HandleSubmit = (index ,value)=>{
          console.log(value)
          if(isNaN(value) || value === " "){
            return ; 
          }
          const newArray = [...inputArray] ; 
          newArray[index] = value.slice(-1) ; 
          setInputArray(newArray);
          if(value && InputRef.current[index+1])
              InputRef.current[index+1].focus();
        }
        const handleKeyDown = (e , index , value)=>{
          if(e.key === "Backspace" && !value){
            InputRef.current[index-1]?.focus();
          }
        }
    
        const handleVerifyOtp = ()=>{
          console.log(inputArray.join(""));
          const OTP = inputArray.join("");
        }
  return (
    <div className=" w-full flex flex-col items-center">
      <div className="text-black  flex flex-wrap justify-center items-center p-10">
        {inputArray.map((input, index) => (
          <div key={index} style={{ display: "flex", alignItems: "center" }}>
            <input
              ref={(element) => (InputRef.current[index] = element)}
              onChange={(e) => {
                HandleSubmit(index, e.target.value);
              }}
              onKeyDown={(e) => handleKeyDown(e, index, e.target.value)}
              value={input}
              style={{
                width: "30px",
                height: "30px",
                margin: "3px",
                textAlign: "center",
              }}
              type="text"
              className="border outline-gray-500 border-2 border-black rounded font-bold"
            />
          </div>
        ))}
      </div>
      <button
        onClick={() => {
          handleVerifyOtp();
        }}
        className="btn"
      >
        VERIFY OTP
      </button>
    </div>
  );
})

export default OtpBox