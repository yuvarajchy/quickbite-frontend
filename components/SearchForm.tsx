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
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-5 max-w-lg">
      <div className="flex gap-2 rounded-xl border border-gray-200 bg-white p-1.5">
        <input
          aria-label="Search food or restaurant"
          placeholder="Search food or restaurant..."
          className="min-w-0 flex-1 px-3 text-sm outline-none"
          {...register("query")}
        />
        <button
          type="submit"
          className="rounded-lg bg-brand px-5 py-2 text-sm font-bold text-white hover:bg-brand-dark"
        >
          Search
        </button>
      </div>
      {errors.query && (
        <p className="mt-1 text-xs text-red-600">{errors.query.message}</p>
      )}
    </form>
  );
}