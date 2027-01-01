"use client";

import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { toast, Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function changePassword() {
    const router = useRouter();
    const [data, setData] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const changePasswordHandler = async () => {
      try {
        setLoading(true);

        const response = await axios.post("/api/users/changePassword", {
          password,
        });

        toast.success(response.data.message);
        router.push("/profile");
      } catch (error: any) {
        console.log(error);
        toast.error(error.response?.data?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200 px-4">
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">
          <Toaster position="top-right" />
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Forgot Password
          </h1>

          <div className="space-y-5">
            <label htmlFor="password">
              password
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              />
            </label>
            <label htmlFor="passwordConfirm">
              confirmPassword
              <input
                type="password"
                placeholder="Confirm your password "
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={`w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 mb-2
                    ${
                      confirmPassword.length > 0 && password !== confirmPassword
                        ? "border-red-500 focus:ring-red-300"
                        : "border-gray-300 focus:ring-blue-500"
                    }`}
              />
            </label>
            <button
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 rounded-lg transition duration-300"
              disabled={
                !password ||
                !confirmPassword ||
                password !== confirmPassword ||
                loading
              }
              onClick={changePasswordHandler}
            >
              {loading ? "changing..." : "Submit"}
            </button>
          </div>
        </div>
      </div>
    );
}
