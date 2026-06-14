import { useForm } from "react-hook-form";
import { Save } from "lucide-react";
import { PageHeader } from "../../components/common/PageHeader";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { useUserProfileStore } from "../../store/userProfileStore";

export function Profile() {
  const profile = useUserProfileStore((state) => state.profile);
  const updateProfile = useUserProfileStore((state) => state.updateProfile);
  const { register, handleSubmit } = useForm({ defaultValues: profile });

  return (
    <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader title="Profile" description="Manage customer identity and contact details." />
      <form onSubmit={handleSubmit(updateProfile)} className="mt-6 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Full name" {...register("name")} />
          <Input label="Email" type="email" {...register("email")} />
          <Input label="Phone" {...register("phone")} />
        </div>
        <Button type="submit" icon={Save} className="mt-5">
          Save changes
        </Button>
      </form>
    </section>
  );
}
