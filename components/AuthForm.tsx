"use client";

import { useState } from "react";
import { AuthFormData } from "@/types/auth";
import Link from "next/link";

export default function AuthForm({
  type,
  onSubmit,
}: {
  type: "login" | "signup";
  onSubmit: (data: AuthFormData) => void;
}) {
  const [form, setForm] = useState<AuthFormData>({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      alert("Email & Password required");
      return;
    }

    if (type === "signup" && !form.name) {
      alert("Name required");
      return;
    }

    onSubmit(form);
  };

  return (
    <div className="max-w-md mx-auto mt-20 border p-6 rounded">
      <h2 className="text-xl font-bold mb-4 text-center">
        {type === "login" ? "Login" : "Sign Up"}
      </h2>

      <form onSubmit={handleSubmit}>
        {type === "signup" && (
          <input
            type="text"
            name="name"
            placeholder="Name"
            className="border p-2 w-full mb-3"
            onChange={handleChange}
          />
        )}

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="border p-2 w-full mb-3"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="border p-2 w-full mb-3"
          onChange={handleChange}
        />

        <button className="bg-blue-500 text-white w-full py-2">
          {type === "login" ? "Login" : "Create Account"}
        </button>

      </form>

      <p className="text-center mt-3 text-sm">
        {type === "login" ? (
          <>
            Don't have an account?{" "}
            <Link href="/auth/signup" className="text-blue-500">
              Sign up
            </Link>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <Link href="/auth/login" className="text-blue-500">
              Login
            </Link>
          </>
        )}
      </p>
    </div>
  );
}