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
    <div className="mb-4">
      <label htmlFor={inputProps.name} className="mb-1.5 block text-base font-bold">
        {label}
      </label>
      <input
        id={inputProps.name}
        {...inputProps}
        className={`w-full rounded-lg border px-4 py-3 text-lg outline-none focus:border-brand ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}