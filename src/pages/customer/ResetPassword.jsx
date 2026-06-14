import { useState } from "react";
import { useForm } from "react-hook-form";
import { KeyRound } from "lucide-react";
import { AuthLayout } from "../../layouts/AuthLayout";
import { authService } from "../../services/authService";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";

export function ResetPassword() {
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm();

  async function onSubmit(values) {
    await authService.resetPassword(values);
    setDone(true);
  }

  return (
    <AuthLayout>
      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-950">Reset Password</h1>
        {done ? (
          <p className="mt-4 rounded-lg bg-emerald-50 p-4 text-sm font-semibold text-emerald-700">Password reset request completed.</p>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
            <Input
              label="New password"
              type="password"
              error={errors.password?.message}
              {...register("password", { required: "Password is required" })}
            />
            <Input
              label="Confirm password"
              type="password"
              error={errors.confirmPassword?.message}
              {...register("confirmPassword", { required: "Confirm password is required" })}
            />
            <Button type="submit" icon={KeyRound} className="w-full" isLoading={isSubmitting}>
              Reset password
            </Button>
          </form>
        )}
      </section>
    </AuthLayout>
  );
}
