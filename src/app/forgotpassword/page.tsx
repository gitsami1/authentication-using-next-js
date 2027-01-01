"use client";
import React, {useState,useEffect} from 'react';
import { sendMailNew } from "@/helper/sendNewMail";
import axios from 'axios';
import {toast, Toaster} from 'react-hot-toast'
import { useRouter } from "next/navigation";

export default  function forgotpassword ()
{
    const [email, setEmail]=useState('');
  const router=useRouter()
    const sendMail = async () => {

      try {
        const response = await axios.post("/api/users/forgotpassword", {
          email,
          emailType: "RESET"
        });

        console.log(response);
        toast.success('reset link sent to the registered email')
        router.push('/login');
      } catch (error: any) {
        console.log("Frontend error:", error.response?.data);
        console.log("Status:", error.response?.status);
        toast.error('invalid email')
      }
    }

    return (
      <div className='flex justify-center items-center h-screen flex-col'>
         <Toaster position="top-right" />
        <h1 className='underline p-2 mb-2'>Forgot Password</h1>
        <label htmlFor="email">Email:
        <input
        className='border border-gray-300 rounded p-2 mb-2'
        id="email" type="text" value={email} onChange={(e)=>setEmail(e.target.value)} />
        </label>
        <button
        className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'
         onClick={sendMail}>Send</button>
      </div>
    );
}