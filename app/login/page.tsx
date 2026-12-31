"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import AuthLayout from "../../components/AuthLayout";
import InputField from "../../components/InputField";
import { loginSchema, type LoginData } from "../../lib/schemas";

export default function LoginPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", rememberMe: false },
  });

  // Runs only when every rule passes
  const onSubmit = () => {
    alert("Ready to send to backend");
    router.push("/");
  };

  return (
    <AuthLayout title="Welcome Back!" subtitle="Login to your account">
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <InputField
          label="Email Address"
          type="email"
          placeholder="enter your email"
          error={errors.email?.message}
          {...register("email")}
        />
        <InputField
          label="Password"
          type="password"
          placeholder="enter your password"
          error={errors.password?.message}
          {...register("password")}
        />

        <div className="mb-5 flex items-center justify-between text-base">
          <label className="flex items-center gap-2 text-muted">
            <input type="checkbox" {...register("rememberMe")} />
            Remember me
          </label>
          <Link href="/forget-password" className="font-bold text-brand">
            Forgot Password?
          </Link>
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-brand py-3.5 text-lg font-bold text-white hover:bg-brand-dark"
        >
          Login
        </button>
      </form>

      <p className="mt-5 text-center text-base">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="font-bold text-brand">
          Sign up
        </Link>
      </p>
    </AuthLayout>
  );
}