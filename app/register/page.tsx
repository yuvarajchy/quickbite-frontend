"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import AuthLayout from "../../components/AuthLayout";
import InputField from "../../components/InputField";
import { registerSchema, type RegisterData } from "../../lib/schemas";

export default function RegisterPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterData>({ resolver: zodResolver(registerSchema) });

  // Runs only when every rule passes
  const onSubmit = () => {
    alert("Ready to send to backend");
    router.push("/login");
  };

  return (
    <AuthLayout
      title="Create an Account"
      subtitle="Fill in your details to get started"
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <InputField
          label="Full Name"
          placeholder="enter your full name"
          error={errors.name?.message}
          {...register("name")}
        />
        <InputField
          label="Email Address"
          type="email"
          placeholder="enter your email"
          error={errors.email?.message}
          {...register("email")}
        />
        <InputField
          label="Contact Number"
          type="tel"
          placeholder="enter your contact number"
          error={errors.phone?.message}
          {...register("phone")}
        />
        <InputField
          label="Delivery Address"
          placeholder="enter your delivery address"
          error={errors.address?.message}
          {...register("address")}
        />
        <InputField
          label="Password"
          type="password"
          placeholder="enter your password"
          error={errors.password?.message}
          {...register("password")}
        />
        <InputField
          label="Confirm Password"
          type="password"
          placeholder="confirm your password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />

        <button
          type="submit"
          className="mt-2 w-full rounded-lg bg-brand py-3.5 text-lg font-bold text-white hover:bg-brand-dark"
        >
          Sign up
        </button>
      </form>

      <p className="mt-5 text-center text-base">
        Already have an account?{" "}
        <Link href="/login" className="font-bold text-brand">
          Login
        </Link>
      </p>
    </AuthLayout>
  );
}