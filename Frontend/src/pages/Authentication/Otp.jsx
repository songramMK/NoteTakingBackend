import React, { useEffect } from 'react'
import { useState } from 'react'
import OtpBox from './OtpBox';

const Otp = () => {

  const [minute , setMinute] = useState(1) ; 
  const [second , setSecond] = useState(59);

  console.log('otp render')

  useEffect(()=>{
    const SetIntervalId = setInterval(()=>{
      if(minute <= 0 && second<= 0){
        clearInterval(SetIntervalId.current);
        return 0;
      }
      if(second > 0 )
        setSecond(second-1); 

      if(second <= 0 ){
        if(minute<= 0 ){
          clearInterval(SetIntervalId.current); 
          return 0 ; 
        }else{
          setMinute(minute -1);
          setSecond(59);
        }
      }

    }, 1000); 
    return ()=>{clearInterval(SetIntervalId)};
  }, [minute, second]);


  return (
    <div className="relative min-h-screen w-full flex flex-col items-center">
      <img
        src="/otpp.png"
        alt="otp"
        className="absolute h-full w-full sm:object-contain inset-0 -z-10 "
      />
      <p className="text-2xl text-center text-wrap mt-30 text-gray-800 font-bold font-serif p-10">
        VERIFY YOUR OTP
      </p>



      <OtpBox></OtpBox>
      <p className='text-black text-xs mt-5'>Time Remaining - {minute < 10 ? `0${minute}` : minute} : {second <  10 ? `0${second}` : second}</p>
    </div>
  );
}

export default Otp