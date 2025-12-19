"use client";

import { Formik, Form, Field } from "formik";
import { useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <Formik
        initialValues={{ email: "", password: "" }}
        onSubmit={(values) => {
          console.log("Login Data:", values);
        }}
      >
        {() => (
          <Form className="w-full max-w-sm rounded-lg bg-white p-6 shadow">
            <h1 className="mb-6 text-center text-2xl font-bold">Login</h1>

            {/* Email */}
            <div className="mb-4">
              <label className="mb-1 block text-sm font-medium">Email</label>
              <Field
                name="email"
                type="email"
                placeholder="Enter email"
                className="w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            {/* Password */}
            <div className="mb-4">
              <label className="mb-1 block text-sm font-medium">Password</label>
              <div className="relative">
                <Field
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  className="w-full rounded-lg border px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-black"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2 text-sm text-gray-600"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-black py-2 text-white hover:bg-gray-800"
            >
              Login
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
