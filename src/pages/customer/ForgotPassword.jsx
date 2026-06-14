import { useState } from "react";
import { useForm } from "react-hook-form";
import { MailCheck } from "lucide-react";
import { AuthLayout } from "../../layouts/AuthLayout";
import { authService } from "../../services/authService";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";

export function ForgotPassword() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm();

  async function onSubmit(values) {
    await authService.forgotPassword(values);
    setSent(true);
  }

  return (
    <AuthLayout>
      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-950">Forgot Password</h1>
        {sent ? (
          <p className="mt-4 rounded-lg bg-emerald-50 p-4 text-sm font-semibold text-emerald-700">Reset link queued for delivery.</p>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
            <Input
              label="Email"
              type="email"
              error={errors.email?.message}
              {...register("email", { required: "Email is required" })}
            />
            <Button type="submit" icon={MailCheck} className="w-full" isLoading={isSubmitting}>
              Send reset link
            </Button>
          </form>
        )}
      </section>
    </AuthLayout>
  );
}
