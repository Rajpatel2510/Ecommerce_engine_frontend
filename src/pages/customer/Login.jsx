import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { LogIn, Mail } from "lucide-react";
import { AuthLayout } from "../../layouts/AuthLayout";
import { authService } from "../../services/authService";
import { useAuthStore } from "../../store/authStore";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";

export function Login() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({ defaultValues: { email: "rhea@example.com", password: "password" } });

  async function onSubmit(values) {
    setIsLoading(true);
    const response = await authService.login(values);
    login(response.data);
    setIsLoading(false);
    navigate("/");
  }

  return (
    <AuthLayout>
      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-950">Login</h1>
        <p className="mt-2 text-sm text-slate-500">Access orders, wishlist, checkout, and portal navigation.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <Input
            label="Email"
            type="email"
            icon={Mail}
            error={errors.email?.message}
            {...register("email", { required: "Email is required" })}
          />
          <Input
            label="Password"
            type="password"
            error={errors.password?.message}
            {...register("password", { required: "Password is required" })}
          />
          <Button type="submit" icon={LogIn} className="w-full" isLoading={isLoading}>
            Login
          </Button>
        </form>
        <div className="mt-5 flex flex-wrap justify-between gap-3 text-sm font-semibold">
          <Link to="/forgot-password" className="text-brand-700">
            Forgot password?
          </Link>
          <Link to="/register" className="text-slate-700 hover:text-brand-700">
            Create account
          </Link>
        </div>
      </section>
    </AuthLayout>
  );
}
