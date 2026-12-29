import type { ComponentProps } from "react";

type InputFieldProps = ComponentProps<"input"> & {
  label: string;
  error?: string;
};

// A label, an input and its validation message
export default function InputField({
  label,
  error,
  ...inputProps
}: InputFieldProps) {
  return (
    <div className="mb-3">
      <label htmlFor={inputProps.name} className="mb-1 block text-sm font-bold">
        {label}
      </label>
      <input
        id={inputProps.name}
        {...inputProps}
        className={`w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-brand ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      />
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}