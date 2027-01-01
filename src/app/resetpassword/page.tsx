    "use client";

    import axios from "axios";
    import Link from "next/link";
    import React, { useEffect, useState } from "react";
    import { toast, Toaster } from "react-hot-toast";
    import { useRouter } from "next/navigation";

    export default function ResetPasswordPage() {
    const router = useRouter();
    const [password, setPassword] = useState("");
    const [passwordConfirm, setPasswordConfirm] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const resetAPICall = async () => {
      const token = new URLSearchParams(window.location.search).get("token");

      if (!token || !password || password !== passwordConfirm) {
        return;
      }
      console.log(token);
      try {
        setLoading(true);

        const response = await axios.post("/api/users/resetpassword", {
          token,
          password,
        });

        setMessage("Password reset successfully!");
        toast.success("password has been changed");
        router.push("/login");
      } catch (error: any) {
        setMessage(error.response?.data?.message || "Something went wrong");
        toast.error("invalid token");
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
            <label htmlFor="password">password
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
        </label>
        <label htmlFor="passwordConfirm">confirmPassword
            <input
              type="password"
              placeholder="Confirm your password "
              value={passwordConfirm}
              onChange={(e) => setPasswordConfirm(e.target.value)}
              className={`w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 mb-2
                ${
                  passwordConfirm.length > 0 && password !== passwordConfirm
                    ? "border-red-500 focus:ring-red-300"
                    : "border-gray-300 focus:ring-blue-500"
                }`}
            />
            </label>
            <button
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 rounded-lg transition duration-300"
              disabled={
                !password ||
                !passwordConfirm ||
                password !== passwordConfirm ||
                loading
              }
              onClick={resetAPICall}
            >
              {loading ? "Resetting..." : "Submit"}
            </button>
          </div>
        </div>
      </div>
    );
    }
