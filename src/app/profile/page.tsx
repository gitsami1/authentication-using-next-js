"use client";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast,Toaster } from "react-hot-toast";
import Link from "next/link";
import React,{useState} from 'react'

export default function ProfilePage() {

    const router = useRouter();
    const [data, setdata]=useState('nothing')

    const logout = async () => {
        try {
            await axios.post('/api/users/logout')
            toast.success('Logout Succesful')
            router.push('/login')
        }
        catch (error:any) {
            console.log(error.message)
            toast.error(error.message)
        }
    }

    const getUserDetails= async() =>{
        const res= await axios.get('/api/users/me')
        console.log(res.data)
        setdata(res.data.data._id)
    }

    return (
      <div className="flex flex-col items-center justify-center min-h-screen py-2">
        <Toaster position="top-right" />
        <h1 className="text-4xl font-bold mb-4">Profile Page</h1>
        <h2 className="p-3 rounded bg-green-500">
          {data === "nothing" ? (
            "nothing"
          ) : (
            <Link href={`/profile/${data}`}>{data}</Link>
          )}
        </h2>
        <p className="text-lg text-gray-700">Welcome to your profile!</p>
        <hr />
        <button
          className="mt-4 px-4 py-2  bg-blue-500 text-white rounded hover:bg-blue-600"
          onClick={logout}
        >
          Logout
        </button>
        <hr />
        <Link
          href="/changePassword"
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Change Password
        </Link>
      </div>
    );
}