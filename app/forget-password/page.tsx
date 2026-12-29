"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import AuthLayout from "../../components/AuthLayout";
import InputField from "../../components/InputField";
import {
  forgetPasswordSchema,
  type ForgetPasswordData,
} from "../../lib/schemas";

export default function ForgetPasswordPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgetPasswordData>({
    resolver: zodResolver(forgetPasswordSchema),
  });

  // Runs only when the email is valid
  const onSubmit = () => {
    alert("Ready to send to backend");
  };

  return (
    <AuthLayout
      title="Forgot Password?"
      subtitle="Enter your email to reset your password"
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <InputField
          label="Email Address"
          type="email"
          placeholder="enter your email"
          error={errors.email?.message}
          {...register("email")}
        />

        <button
          type="submit"
          className="mt-2 w-full rounded-lg bg-brand py-2.5 font-bold text-white hover:bg-brand-dark"
        >
          Send reset link
        </button>
      </form>

      <p className="mt-4 text-center text-sm">
        Remembered it?{" "}
        <Link href="/login" className="font-bold text-brand">
          Back to Login
        </Link>
      </p>
    </AuthLayout>
  );
}