import Logo from "./logo";

type AuthLayoutProps = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
};

// Shared layout for Register, Login and Forget Password
export default function AuthLayout({
  title,
  subtitle,
  children,
}: AuthLayoutProps) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <Logo />
      <h1 className="mt-4 text-2xl font-bold">{title}</h1>
      <p className="mt-1 text-sm text-muted">{subtitle}</p>
      <div className="mt-5 w-full max-w-sm rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        {children}
      </div>
    </main>
  );
}