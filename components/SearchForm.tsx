"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { searchSchema, type SearchData } from "../lib/schemas";

export default function SearchForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SearchData>({ resolver: zodResolver(searchSchema) });

  // Runs only when the search text is valid
  const onSubmit = () => {
    alert("Ready to send to backend");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 max-w-lg">
      <div className="flex gap-2 rounded-full border border-gray-200 bg-white p-2 shadow-lg focus-within:border-brand">
        <input
          aria-label="Search food or restaurant"
          placeholder="Search food or restaurant..."
          className="min-w-0 flex-1 rounded-full px-4 outline-none"
          {...register("query")}
        />
        <button
          type="submit"
          className="rounded-full bg-brand px-6 py-3 font-bold text-white transition hover:bg-brand-dark"
        >
          Search
        </button>
      </div>
      {errors.query && (
        <p className="mt-2 pl-4 text-sm text-red-600">{errors.query.message}</p>
      )}
    </form>
  );
}