"use client";

import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import Image from "next/image";

export default function SignupCard() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const onSubmit = () => {
    alert("Account Created Successfully!");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-white rounded-3xl p-8 shadow-[0_30px_80px_rgba(0,0,0,0.15)] w-full max-w-md text-black"
    >
      {/* Heading */}
      <h2 className="text-2xl font-extrabold text-center mb-6 tracking-tight">
        Create Your Free Account
      </h2>

      {/* Social Icons */}
      <div className="flex justify-center gap-5 mb-5">
        {[
          { name: "google", hover: "hover:shadow-red-400/50" },
          { name: "facebook", hover: "hover:shadow-blue-500/50" },
          { name: "linkedin", hover: "hover:shadow-sky-500/50" }
        ].map(({ name, hover }) => (
          <motion.button
            key={name}
            whileHover={{ scale: 1.15, rotate: 3 }}
            whileTap={{ scale: 0.9 }}
            className={`w-12 h-12 flex items-center justify-center rounded-xl border bg-white shadow-md transition-all duration-300 ${hover} hover:shadow-xl cursor-pointer`}
          >
            <Image
              src={`/icons/${name}.png`}
              alt={name}
              width={22}
              height={22}
            />
          </motion.button>
        ))}
      </div>

      <div className="text-center text-sm text-slate-400 my-4">
        or sign up with email
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Email */}
        <div>
          <input
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Invalid email address"
              }
            })}
            placeholder="Email Address"
            className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-sky-400 transition cursor-text"
          />
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div>
          <input
            type="password"
            {...register("password", {
              required: "Password required",
              minLength: {
                value: 6,
                message: "Minimum 6 characters"
              }
            })}
            placeholder="Password"
            className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-sky-400 transition cursor-text"
          />
          {errors.password && (
            <p className="text-red-500 text-xs mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <motion.button
          whileHover={{
            scale: 1.03,
            boxShadow: "0px 12px 30px rgba(56,189,248,0.45)"
          }}
          whileTap={{ scale: 0.97 }}
          className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-emerald-400 via-sky-400 to-blue-500 transition-all duration-300 cursor-pointer"
        >
          Start Learning for Free
        </motion.button>
      </form>

      {/* Footer */}
      <p className="text-xs text-center text-slate-400 mt-5 leading-relaxed">
        By continuing, you agree to our{" "}
        <span className="text-blue-600 cursor-pointer hover:underline">
          Terms
        </span>{" "}
        &{" "}
        <span className="text-blue-600 cursor-pointer hover:underline">
          Privacy Policy
        </span>
      </p>
    </motion.div>
  );
}
