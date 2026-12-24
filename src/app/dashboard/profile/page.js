"use client";

import { useState } from "react";
import { toast } from "sonner";
import Avatar from "@/components/Avatar";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { uploadImage } from "@/lib/uploadImage";

const input = "mt-1 w-full rounded-md border bg-background px-3 py-2 font-normal";

export default function ProfilePage() {
  const { data: session, isPending } = authClient.useSession();
  const [saving, setSaving] = useState(false);

  async function save(event) {
    event.preventDefault();
    const { name, phone, address, photo } = Object.fromEntries(new FormData(event.currentTarget));
    setSaving(true);
    try {
      const image = photo?.size ? await uploadImage(photo) : undefined;
      const { error } = await authClient.updateUser({ name, phone, address, ...(image && { image }) });
      if (error) throw new Error(error.message || "Could not save your profile");
      toast.success("Profile saved");
    } catch (err) {
      toast.error(err.message);
    }
    setSaving(false);
  }

  if (isPending || !session) return <p>Loading profile...</p>;
  const user = session.user;

  return (
    <div className="max-w-lg">
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Profile</h1>
      <div className="mb-6 flex items-center gap-4">
        <Avatar user={user} className="size-20 text-3xl" />
        <div>
          <p className="font-semibold">{user.email}</p>
          <p className="capitalize text-muted-foreground">{user.role ?? "customer"}</p>
        </div>
      </div>

      {/* The key reloads the form after the session changes */}
      <form key={`${user.name}${user.image}${user.phone}${user.address}`} onSubmit={save} className="space-y-4">
        <label className="block font-semibold">Name<input name="name" defaultValue={user.name} required className={input} /></label>
        <label className="block font-semibold">Phone number<input name="phone" type="tel" defaultValue={user.phone ?? ""} className={input} /></label>
        <label className="block font-semibold">Address<input name="address" defaultValue={user.address ?? ""} className={input} /></label>
        <label className="block font-semibold">Upload or change photo<input name="photo" type="file" accept="image/*" className={input} /></label>
        <Button type="submit" disabled={saving}>{saving ? "Saving..." : "Save profile"}</Button>
      </form>
    </div>
  );
}