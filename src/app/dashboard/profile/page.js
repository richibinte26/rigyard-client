"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import FormField from "@/components/FormField";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

export default function ProfilePage() {
  const { refetch } = authClient.useSession();
  const [profile, setProfile] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api("/api/users/me").then(setProfile).catch((e) => toast.error(e.message));
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget));
    setSaving(true);
    try {
      setProfile(await api("/api/users/me", { method: "PATCH", body }));
      refetch();
      toast.success("Profile updated");
    } catch (error) {
      toast.error(error.message);
    }
    setSaving(false);
  }

  if (!profile) return <p>Loading profile...</p>;

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-4 rounded-xl border bg-card p-6">
      <h1 className="text-3xl font-bold">My Profile</h1>
      {profile.image && (
        <img src={profile.image} alt={profile.name} className="size-20 rounded-full object-cover" />
      )}
      <p className="text-sm text-muted-foreground">{profile.email} · {profile.role}</p>
      <FormField label="Name" name="name" defaultValue={profile.name} />
      <FormField label="Photo link" name="image" type="url" required={false} defaultValue={profile.image || ""} />
      <FormField label="Phone number" name="phone" required={false} defaultValue={profile.phone || ""} />
      <FormField label="Address" name="address" required={false} defaultValue={profile.address || ""} />
      <Button type="submit" disabled={saving}>{saving ? "Saving..." : "Save changes"}</Button>
    </form>
  );
}