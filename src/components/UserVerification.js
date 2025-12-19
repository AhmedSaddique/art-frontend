"use client";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";
import { FaSpinner } from "react-icons/fa";

export const UserVerification = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const verificationToken = searchParams.get("verificationToken");
  const email = searchParams.get("email");

  return (
    <div className="p-10 flex items-center justify-center px-2">
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm px-8 py-10 mx-auto max-w-xl w-full space-y-6">
        <h1 className="font-semibold text-2xl">Email Verification</h1>

        <p className="leading-relaxed text-gray-600">
          Click the button below to verify your email address.
        </p>

        <div className="flex gap-4 items-center">
          <button
            className="bg-red-500 text-white py-3 px-3 md:px-6 hover:bg-primary/90 rounded-md font-semibold cursor-pointer disabled:opacity-60 flex items-center justify-center gap-2"
          >
            <FaSpinner className="animate-spin" />
            Verify Email
          </button>

        </div>

        <div className="text-center pt-4 space-y-1 text-gray-500 text-sm">
          <p>This is an automated email. Please do not reply.</p>
          <p>© 2025 All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};
